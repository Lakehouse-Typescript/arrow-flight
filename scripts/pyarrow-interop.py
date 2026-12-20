import json
import os
import sys

import pyarrow as pa
import pyarrow.flight as flight


DICTIONARY_ROWS = [
    {"id": 1, "label": "Ada"}, {"id": 2, "label": "Lin"},
    {"id": 3, "label": "Lin"}, {"id": 4, "label": "Ada"},
]


def batches():
    dictionary = pa.dictionary(pa.int32(), pa.string())
    schema = pa.schema([("id", pa.int32()), ("label", dictionary)])
    result = []
    for ids, values in [
        ([1, 2], ["Ada", "Lin"]),
        ([3, 4], ["Lin", "Ada"]),
    ]:
        labels_array = pa.DictionaryArray.from_arrays(
            pa.array([0, 1], type=pa.int32()), pa.array(values)
        )
        result.append(pa.RecordBatch.from_arrays(
            [pa.array(ids, type=pa.int32()), labels_array], schema=schema
        ))
    return schema, result


def client_test():
    client = flight.FlightClient(os.environ["FLIGHT_SERVER_URI"])
    try:
        descriptor = flight.FlightDescriptor.for_path("pyarrow", "interop")
        schema = client.get_schema(descriptor).schema
        assert schema.names == ["id", "name"], schema
        info = client.get_flight_info(descriptor)
        assert info.schema.equals(schema), info.schema
        assert info.total_records == 2, info.total_records
        table = client.do_get(info.endpoints[0].ticket).read_all()
        assert table.to_pylist() == [
            {"id": 1, "name": "Ada"}, {"id": 2, "name": "Lin"}
        ], table.to_pylist()

        writer, metadata = client.do_put(descriptor, table.schema)
        writer.write_table(table)
        writer.done_writing()
        assert metadata.read().to_pybytes() == b"2"
        writer.close()

        writer, reader = client.do_exchange(descriptor)
        writer.begin(table.schema)
        writer.write_table(table)
        writer.done_writing()
        exchanged = reader.read_all()
        assert exchanged.equals(table), exchanged
        writer.close()

        downloaded = client.do_get(flight.Ticket(b"dictionary")).read_all()
        assert downloaded.to_pylist() == DICTIONARY_ROWS
        schema, dictionary_batches = batches()
        writer, metadata = client.do_put(flight.FlightDescriptor.for_path("pyarrow", "dictionary"), schema)
        for batch in dictionary_batches:
            writer.write_batch(batch)
        writer.done_writing()
        assert json.loads(metadata.read().to_pybytes()) == DICTIONARY_ROWS
        writer.close()
    finally:
        client.close()


class Server(flight.FlightServerBase):
    def __init__(self):
        super().__init__(("127.0.0.1", 0))
        self.schema, self.batches = batches()

    def get_schema(self, context, descriptor):
        return flight.SchemaResult(self.schema)

    def get_flight_info(self, context, descriptor):
        return flight.FlightInfo(
            self.schema, descriptor, [flight.FlightEndpoint(b"rows", [])],
            total_records=4
        )

    def do_get(self, context, ticket):
        return flight.RecordBatchStream(pa.Table.from_batches(self.batches, schema=self.schema))

    def do_put(self, context, descriptor, reader, writer):
        if descriptor.path == [b"pyarrow", b"dictionary"]:
            rows = [row for chunk in reader if chunk.data is not None for row in chunk.data.to_pylist()]
            writer.write(pa.py_buffer(json.dumps(rows).encode()))
            return
        count = sum(chunk.data.num_rows for chunk in reader if chunk.data is not None)
        writer.write(pa.py_buffer(str(count).encode()))

    def do_exchange(self, context, descriptor, reader, writer):
        writer.begin(reader.schema)
        for chunk in reader:
            if chunk.data is not None:
                writer.write_batch(chunk.data)


if __name__ == "__main__":
    if sys.argv[1] == "client":
        client_test()
    else:
        server = Server()
        print(server.port, flush=True)
        sys.stdin.readline()
        server.shutdown()
