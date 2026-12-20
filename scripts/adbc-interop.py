import json
import os
import sys

import pyarrow as pa


def sql_info(requested):
    values = {
        0: (0, "Arrow Flight test server"),
        1: (0, "1.0"),
        2: (0, "1.0"),
        3: (1, False),
        4: (1, True),
        5: (1, False),
        8: (3, 0),
        9: (1, False),
        10: (1, False),
        11: (1, False),
    }
    names = [
        "string_value", "bool_value", "bigint_value", "int32_bitmask",
        "string_list", "int32_to_int32_list_map",
    ]
    types = [
        pa.string(), pa.bool_(), pa.int64(), pa.int32(),
        pa.list_(pa.string()), pa.map_(pa.int32(), pa.list_(pa.int32())),
    ]
    ids, codes, offsets = [], [], []
    children = [[] for _ in types]
    for key in requested or values:
        if key not in values:
            continue
        code, value = values[key]
        ids.append(key)
        codes.append(code)
        offsets.append(len(children[code]))
        children[code].append(value)
    union = pa.UnionArray.from_dense(
        pa.array(codes, type=pa.int8()),
        pa.array(offsets, type=pa.int32()),
        [pa.array(child, type=kind) for child, kind in zip(children, types)],
        field_names=names,
        type_codes=list(range(len(types))),
    )
    schema = pa.schema([pa.field("info_name", pa.uint32(), nullable=False), pa.field("value", union.type)])
    batch = pa.RecordBatch.from_arrays([pa.array(ids, type=pa.uint32()), union], schema=schema)
    with pa.ipc.new_stream(sys.stdout.buffer, schema) as writer:
        writer.write_batch(batch)


def client_test():
    import adbc_driver_flightsql.dbapi as dbapi

    with dbapi.connect(os.environ["FLIGHT_URI"], autocommit=True) as connection:
        with connection.cursor() as cursor:
            cursor.execute("SELECT id FROM people")
            assert cursor.fetchall() == [(1,), (2,)]
            cursor.execute("SELECT ? AS id", (42,))
            assert cursor.fetchall() == [(42,)]
            cursor.execute("UPDATE people SET id = 3")
            assert cursor.rowcount == 2
    print("ADBC Flight SQL queries, binding, and updates verified.", flush=True)


if __name__ == "__main__":
    if sys.argv[1] == "info":
        sql_info(json.loads(sys.argv[2]))
    else:
        client_test()
