/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements. See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership. The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License. You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied. See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import * as $$protobuf_runtime from "buffers-protocol/runtime";
import type * as $$protobuf_schema from "buffers-protocol";

$$protobuf_runtime.registerFileDescriptor({
  "name": "google/protobuf/timestamp.proto",
  "packageName": "google.protobuf",
  "syntax": "proto3",
  "imports": [],
  "options": [
    {
      "name": "cc_enable_arenas",
      "value": true,
      "span": {
        "start": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1706,
          "line": 35,
          "column": 1
        },
        "end": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1736,
          "line": 35,
          "column": 31
        }
      }
    },
    {
      "name": "go_package",
      "value": "google.golang.org/protobuf/types/known/timestamppb",
      "span": {
        "start": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1738,
          "line": 36,
          "column": 1
        },
        "end": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1810,
          "line": 36,
          "column": 73
        }
      }
    },
    {
      "name": "java_package",
      "value": "com.google.protobuf",
      "span": {
        "start": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1812,
          "line": 37,
          "column": 1
        },
        "end": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1855,
          "line": 37,
          "column": 44
        }
      }
    },
    {
      "name": "java_outer_classname",
      "value": "TimestampProto",
      "span": {
        "start": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1857,
          "line": 38,
          "column": 1
        },
        "end": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1903,
          "line": 38,
          "column": 47
        }
      }
    },
    {
      "name": "java_multiple_files",
      "value": true,
      "span": {
        "start": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1905,
          "line": 39,
          "column": 1
        },
        "end": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1938,
          "line": 39,
          "column": 34
        }
      }
    },
    {
      "name": "objc_class_prefix",
      "value": "GPB",
      "span": {
        "start": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1940,
          "line": 40,
          "column": 1
        },
        "end": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1972,
          "line": 40,
          "column": 33
        }
      }
    },
    {
      "name": "csharp_namespace",
      "value": "Google.Protobuf.WellKnownTypes",
      "span": {
        "start": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 1974,
          "line": 41,
          "column": 1
        },
        "end": {
          "source": "google/protobuf/timestamp.proto",
          "offset": 2032,
          "line": 41,
          "column": 59
        }
      }
    }
  ],
  "span": {
    "start": {
      "source": "google/protobuf/timestamp.proto",
      "offset": 1660,
      "line": 31,
      "column": 1
    },
    "end": {
      "source": "google/protobuf/timestamp.proto",
      "offset": 6595,
      "line": 146,
      "column": 1
    },
    "leadingDetachedComments": [
      "Protocol Buffers - Google's data interchange format\nCopyright 2008 Google Inc.  All rights reserved.\nhttps://developers.google.com/protocol-buffers/\n\nRedistribution and use in source and binary forms, with or without\nmodification, are permitted provided that the following conditions are\nmet:\n\n    * Redistributions of source code must retain the above copyright\nnotice, this list of conditions and the following disclaimer.\n    * Redistributions in binary form must reproduce the above\ncopyright notice, this list of conditions and the following disclaimer\nin the documentation and/or other materials provided with the\ndistribution.\n    * Neither the name of Google Inc. nor the names of its\ncontributors may be used to endorse or promote products derived from\nthis software without specific prior written permission.\n\nTHIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS\n\"AS IS\" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT\nLIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR\nA PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT\nOWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,\nSPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT\nLIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,\nDATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY\nTHEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT\n(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE\nOF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE."
    ]
  },
  "messages": new Map([
    [
      "google.protobuf.Timestamp",
      {
        "fullName": "google.protobuf.Timestamp",
        "fields": [
          {
            "name": "seconds",
            "propertyName": "seconds",
            "jsonName": "seconds",
            "number": 1,
            "type": "int64",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "google/protobuf/timestamp.proto",
                "offset": 6230,
                "line": 137,
                "column": 3
              },
              "end": {
                "source": "google/protobuf/timestamp.proto",
                "offset": 6247,
                "line": 137,
                "column": 20
              },
              "leadingComments": "Represents seconds of UTC time since Unix epoch 1970-01-01T00:00:00Z. Must\nbe between -62135596800 and 253402300799 inclusive (which corresponds to\n0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z)."
            }
          },
          {
            "name": "nanos",
            "propertyName": "nanos",
            "jsonName": "nanos",
            "number": 2,
            "type": "int32",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "google/protobuf/timestamp.proto",
                "offset": 6576,
                "line": 144,
                "column": 3
              },
              "end": {
                "source": "google/protobuf/timestamp.proto",
                "offset": 6591,
                "line": 144,
                "column": 18
              },
              "leadingComments": "Non-negative fractions of a second at nanosecond resolution. This field is\nthe nanosecond portion of the duration, not an alternative to seconds.\nNegative second values with fractions must still have non-negative nanos\nvalues that count forward in time. Must be between 0 and 999,999,999\ninclusive."
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "seconds",
            {
              "name": "seconds",
              "propertyName": "seconds",
              "jsonName": "seconds",
              "number": 1,
              "type": "int64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6230,
                  "line": 137,
                  "column": 3
                },
                "end": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6247,
                  "line": 137,
                  "column": 20
                },
                "leadingComments": "Represents seconds of UTC time since Unix epoch 1970-01-01T00:00:00Z. Must\nbe between -62135596800 and 253402300799 inclusive (which corresponds to\n0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z)."
              }
            }
          ],
          [
            "nanos",
            {
              "name": "nanos",
              "propertyName": "nanos",
              "jsonName": "nanos",
              "number": 2,
              "type": "int32",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6576,
                  "line": 144,
                  "column": 3
                },
                "end": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6591,
                  "line": 144,
                  "column": 18
                },
                "leadingComments": "Non-negative fractions of a second at nanosecond resolution. This field is\nthe nanosecond portion of the duration, not an alternative to seconds.\nNegative second values with fractions must still have non-negative nanos\nvalues that count forward in time. Must be between 0 and 999,999,999\ninclusive."
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "seconds",
            {
              "name": "seconds",
              "propertyName": "seconds",
              "jsonName": "seconds",
              "number": 1,
              "type": "int64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6230,
                  "line": 137,
                  "column": 3
                },
                "end": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6247,
                  "line": 137,
                  "column": 20
                },
                "leadingComments": "Represents seconds of UTC time since Unix epoch 1970-01-01T00:00:00Z. Must\nbe between -62135596800 and 253402300799 inclusive (which corresponds to\n0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z)."
              }
            }
          ],
          [
            "nanos",
            {
              "name": "nanos",
              "propertyName": "nanos",
              "jsonName": "nanos",
              "number": 2,
              "type": "int32",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6576,
                  "line": 144,
                  "column": 3
                },
                "end": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6591,
                  "line": 144,
                  "column": 18
                },
                "leadingComments": "Non-negative fractions of a second at nanosecond resolution. This field is\nthe nanosecond portion of the duration, not an alternative to seconds.\nNegative second values with fractions must still have non-negative nanos\nvalues that count forward in time. Must be between 0 and 999,999,999\ninclusive."
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "seconds",
              "propertyName": "seconds",
              "jsonName": "seconds",
              "number": 1,
              "type": "int64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6230,
                  "line": 137,
                  "column": 3
                },
                "end": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6247,
                  "line": 137,
                  "column": 20
                },
                "leadingComments": "Represents seconds of UTC time since Unix epoch 1970-01-01T00:00:00Z. Must\nbe between -62135596800 and 253402300799 inclusive (which corresponds to\n0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z)."
              }
            }
          ],
          [
            2,
            {
              "name": "nanos",
              "propertyName": "nanos",
              "jsonName": "nanos",
              "number": 2,
              "type": "int32",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6576,
                  "line": 144,
                  "column": 3
                },
                "end": {
                  "source": "google/protobuf/timestamp.proto",
                  "offset": 6591,
                  "line": 144,
                  "column": 18
                },
                "leadingComments": "Non-negative fractions of a second at nanosecond resolution. This field is\nthe nanosecond portion of the duration, not an alternative to seconds.\nNegative second values with fractions must still have non-negative nanos\nvalues that count forward in time. Must be between 0 and 999,999,999\ninclusive."
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "google/protobuf/timestamp.proto",
            "offset": 5998,
            "line": 133,
            "column": 1
          },
          "end": {
            "source": "google/protobuf/timestamp.proto",
            "offset": 6593,
            "line": 145,
            "column": 1
          },
          "leadingComments": "A Timestamp represents a point in time independent of any time zone or local\ncalendar, encoded as a count of seconds and fractions of seconds at\nnanosecond resolution. The count is relative to an epoch at UTC midnight on\nJanuary 1, 1970, in the proleptic Gregorian calendar which extends the\nGregorian calendar backwards to year one.\n\nAll minutes are 60 seconds long. Leap seconds are \"smeared\" so that no leap\nsecond table is needed for interpretation, using a [24-hour linear\nsmear](https://developers.google.com/time/smear).\n\nThe range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By\nrestricting to that range, we ensure that we can convert to and from [RFC\n3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.\n\n# Examples\n\nExample 1: Compute Timestamp from POSIX `time()`.\n\n    Timestamp timestamp;\n    timestamp.set_seconds(time(NULL));\n    timestamp.set_nanos(0);\n\nExample 2: Compute Timestamp from POSIX `gettimeofday()`.\n\n    struct timeval tv;\n    gettimeofday(&tv, NULL);\n\n    Timestamp timestamp;\n    timestamp.set_seconds(tv.tv_sec);\n    timestamp.set_nanos(tv.tv_usec * 1000);\n\nExample 3: Compute Timestamp from Win32 `GetSystemTimeAsFileTime()`.\n\n    FILETIME ft;\n    GetSystemTimeAsFileTime(&ft);\n    UINT64 ticks = (((UINT64)ft.dwHighDateTime) << 32) | ft.dwLowDateTime;\n\n    // A Windows tick is 100 nanoseconds. Windows epoch 1601-01-01T00:00:00Z\n    // is 11644473600 seconds before Unix epoch 1970-01-01T00:00:00Z.\n    Timestamp timestamp;\n    timestamp.set_seconds((INT64) ((ticks / 10000000) - 11644473600LL));\n    timestamp.set_nanos((INT32) ((ticks % 10000000) * 100));\n\nExample 4: Compute Timestamp from Java `System.currentTimeMillis()`.\n\n    long millis = System.currentTimeMillis();\n\n    Timestamp timestamp = Timestamp.newBuilder().setSeconds(millis / 1000)\n        .setNanos((int) ((millis % 1000) * 1000000)).build();\n\nExample 5: Compute Timestamp from Java `Instant.now()`.\n\n    Instant now = Instant.now();\n\n    Timestamp timestamp =\n        Timestamp.newBuilder().setSeconds(now.getEpochSecond())\n            .setNanos(now.getNano()).build();\n\nExample 6: Compute Timestamp from current time in Python.\n\n    timestamp = Timestamp()\n    timestamp.GetCurrentTime()\n\n# JSON Mapping\n\nIn JSON format, the Timestamp type is encoded as a string in the\n[RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) format. That is, the\nformat is \"{year}-{month}-{day}T{hour}:{min}:{sec}[.{frac_sec}]Z\"\nwhere {year} is always expressed using four digits while {month}, {day},\n{hour}, {min}, and {sec} are zero-padded to two digits each. The fractional\nseconds, which can go up to 9 digits (i.e. up to 1 nanosecond resolution),\nare optional. The \"Z\" suffix indicates the timezone (\"UTC\"); the timezone\nis required. A ProtoJSON serializer should always use UTC (as indicated by\n\"Z\") when printing the Timestamp type and a ProtoJSON parser should be\nable to accept both UTC and other timezones (as indicated by an offset).\n\nFor example, \"2017-01-15T01:30:15.01Z\" encodes 15.01 seconds past\n01:30 UTC on January 15, 2017.\n\nIn JavaScript, one can convert a Date object to this format using the\nstandard\n[toISOString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString)\nmethod. In Python, a standard `datetime.datetime` object can be converted\nto this format using\n[`strftime`](https://docs.python.org/2/library/time.html#time.strftime) with\nthe time format spec '%Y-%m-%dT%H:%M:%S.%fZ'. Likewise, in Java, one can use\nthe Joda Time's [`ISODateTimeFormat.dateTime()`](\nhttp://joda-time.sourceforge.net/apidocs/org/joda/time/format/ISODateTimeFormat.html#dateTime()\n) to obtain a formatter capable of generating timestamps in this format.\n"
        }
      }
    ]
  ]),
  "enums": new Map([]),
  "services": new Map([]),
  "extensions": new Map([])
} as unknown as $$protobuf_schema.FileDescriptor);
/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 * <p>
 * http://www.apache.org/licenses/LICENSE-2.0
 * <p>
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
export const protobufFileDescriptor = $$protobuf_runtime.registerFileDescriptor({
  "name": "Flight.proto",
  "packageName": "arrow.flight.protocol",
  "syntax": "proto3",
  "imports": [
    {
      "path": "google/protobuf/timestamp.proto",
      "modifier": "normal",
      "span": {
        "start": {
          "source": "Flight.proto",
          "offset": 830,
          "line": 20,
          "column": 1
        },
        "end": {
          "source": "Flight.proto",
          "offset": 870,
          "line": 20,
          "column": 41
        }
      }
    }
  ],
  "options": [
    {
      "name": "java_package",
      "value": "org.apache.arrow.flight.impl",
      "span": {
        "start": {
          "source": "Flight.proto",
          "offset": 873,
          "line": 22,
          "column": 1
        },
        "end": {
          "source": "Flight.proto",
          "offset": 925,
          "line": 22,
          "column": 53
        }
      }
    },
    {
      "name": "go_package",
      "value": "github.com/apache/arrow-go/arrow/flight/gen/flight",
      "span": {
        "start": {
          "source": "Flight.proto",
          "offset": 927,
          "line": 23,
          "column": 1
        },
        "end": {
          "source": "Flight.proto",
          "offset": 999,
          "line": 23,
          "column": 73
        }
      }
    },
    {
      "name": "csharp_namespace",
      "value": "Apache.Arrow.Flight.Protocol",
      "span": {
        "start": {
          "source": "Flight.proto",
          "offset": 1001,
          "line": 24,
          "column": 1
        },
        "end": {
          "source": "Flight.proto",
          "offset": 1057,
          "line": 24,
          "column": 57
        }
      }
    }
  ],
  "span": {
    "start": {
      "source": "Flight.proto",
      "offset": 811,
      "line": 19,
      "column": 1
    },
    "end": {
      "source": "Flight.proto",
      "offset": 22737,
      "line": 679,
      "column": 1
    },
    "leadingDetachedComments": [
      "Licensed to the Apache Software Foundation (ASF) under one\nor more contributor license agreements.  See the NOTICE file\ndistributed with this work for additional information\nregarding copyright ownership.  The ASF licenses this file\nto you under the Apache License, Version 2.0 (the\n\"License\"); you may not use this file except in compliance\nwith the License.  You may obtain a copy of the License at\n<p>\nhttp://www.apache.org/licenses/LICENSE-2.0\n<p>\nUnless required by applicable law or agreed to in writing, software\ndistributed under the License is distributed on an \"AS IS\" BASIS,\nWITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\nSee the License for the specific language governing permissions and\nlimitations under the License."
    ]
  },
  "messages": new Map([
    [
      "arrow.flight.protocol.HandshakeRequest",
      {
        "fullName": "arrow.flight.protocol.HandshakeRequest",
        "fields": [
          {
            "name": "protocol_version",
            "propertyName": "protocolVersion",
            "jsonName": "protocolVersion",
            "number": 1,
            "type": "uint64",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 6772,
                "line": 155,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 6799,
                "line": 155,
                "column": 30
              },
              "leadingComments": "A defined protocol version"
            }
          },
          {
            "name": "payload",
            "propertyName": "payload",
            "jsonName": "payload",
            "number": 2,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 6851,
                "line": 160,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 6868,
                "line": 160,
                "column": 20
              },
              "leadingComments": "Arbitrary auth/handshake info."
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "protocol_version",
            {
              "name": "protocol_version",
              "propertyName": "protocolVersion",
              "jsonName": "protocolVersion",
              "number": 1,
              "type": "uint64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 6772,
                  "line": 155,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 6799,
                  "line": 155,
                  "column": 30
                },
                "leadingComments": "A defined protocol version"
              }
            }
          ],
          [
            "payload",
            {
              "name": "payload",
              "propertyName": "payload",
              "jsonName": "payload",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 6851,
                  "line": 160,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 6868,
                  "line": 160,
                  "column": 20
                },
                "leadingComments": "Arbitrary auth/handshake info."
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "protocolVersion",
            {
              "name": "protocol_version",
              "propertyName": "protocolVersion",
              "jsonName": "protocolVersion",
              "number": 1,
              "type": "uint64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 6772,
                  "line": 155,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 6799,
                  "line": 155,
                  "column": 30
                },
                "leadingComments": "A defined protocol version"
              }
            }
          ],
          [
            "payload",
            {
              "name": "payload",
              "propertyName": "payload",
              "jsonName": "payload",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 6851,
                  "line": 160,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 6868,
                  "line": 160,
                  "column": 20
                },
                "leadingComments": "Arbitrary auth/handshake info."
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "protocol_version",
              "propertyName": "protocolVersion",
              "jsonName": "protocolVersion",
              "number": 1,
              "type": "uint64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 6772,
                  "line": 155,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 6799,
                  "line": 155,
                  "column": 30
                },
                "leadingComments": "A defined protocol version"
              }
            }
          ],
          [
            2,
            {
              "name": "payload",
              "propertyName": "payload",
              "jsonName": "payload",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 6851,
                  "line": 160,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 6868,
                  "line": 160,
                  "column": 20
                },
                "leadingComments": "Arbitrary auth/handshake info."
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 6699,
            "line": 150,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 6870,
            "line": 161,
            "column": 1
          },
          "leadingComments": "The request that a client provides to a server on handshake."
        }
      }
    ],
    [
      "arrow.flight.protocol.HandshakeResponse",
      {
        "fullName": "arrow.flight.protocol.HandshakeResponse",
        "fields": [
          {
            "name": "protocol_version",
            "propertyName": "protocolVersion",
            "jsonName": "protocolVersion",
            "number": 1,
            "type": "uint64",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 6947,
                "line": 168,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 6974,
                "line": 168,
                "column": 30
              },
              "leadingComments": "A defined protocol version"
            }
          },
          {
            "name": "payload",
            "propertyName": "payload",
            "jsonName": "payload",
            "number": 2,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 7026,
                "line": 173,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 7043,
                "line": 173,
                "column": 20
              },
              "leadingComments": "Arbitrary auth/handshake info."
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "protocol_version",
            {
              "name": "protocol_version",
              "propertyName": "protocolVersion",
              "jsonName": "protocolVersion",
              "number": 1,
              "type": "uint64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 6947,
                  "line": 168,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 6974,
                  "line": 168,
                  "column": 30
                },
                "leadingComments": "A defined protocol version"
              }
            }
          ],
          [
            "payload",
            {
              "name": "payload",
              "propertyName": "payload",
              "jsonName": "payload",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7026,
                  "line": 173,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7043,
                  "line": 173,
                  "column": 20
                },
                "leadingComments": "Arbitrary auth/handshake info."
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "protocolVersion",
            {
              "name": "protocol_version",
              "propertyName": "protocolVersion",
              "jsonName": "protocolVersion",
              "number": 1,
              "type": "uint64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 6947,
                  "line": 168,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 6974,
                  "line": 168,
                  "column": 30
                },
                "leadingComments": "A defined protocol version"
              }
            }
          ],
          [
            "payload",
            {
              "name": "payload",
              "propertyName": "payload",
              "jsonName": "payload",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7026,
                  "line": 173,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7043,
                  "line": 173,
                  "column": 20
                },
                "leadingComments": "Arbitrary auth/handshake info."
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "protocol_version",
              "propertyName": "protocolVersion",
              "jsonName": "protocolVersion",
              "number": 1,
              "type": "uint64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 6947,
                  "line": 168,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 6974,
                  "line": 168,
                  "column": 30
                },
                "leadingComments": "A defined protocol version"
              }
            }
          ],
          [
            2,
            {
              "name": "payload",
              "propertyName": "payload",
              "jsonName": "payload",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7026,
                  "line": 173,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7043,
                  "line": 173,
                  "column": 20
                },
                "leadingComments": "Arbitrary auth/handshake info."
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 6873,
            "line": 163,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 7045,
            "line": 174,
            "column": 1
          }
        }
      }
    ],
    [
      "arrow.flight.protocol.BasicAuth",
      {
        "fullName": "arrow.flight.protocol.BasicAuth",
        "fields": [
          {
            "name": "username",
            "propertyName": "username",
            "jsonName": "username",
            "number": 2,
            "type": "string",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 7113,
                "line": 180,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 7132,
                "line": 180,
                "column": 22
              }
            }
          },
          {
            "name": "password",
            "propertyName": "password",
            "jsonName": "password",
            "number": 3,
            "type": "string",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 7136,
                "line": 181,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 7155,
                "line": 181,
                "column": 22
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "username",
            {
              "name": "username",
              "propertyName": "username",
              "jsonName": "username",
              "number": 2,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7113,
                  "line": 180,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7132,
                  "line": 180,
                  "column": 22
                }
              }
            }
          ],
          [
            "password",
            {
              "name": "password",
              "propertyName": "password",
              "jsonName": "password",
              "number": 3,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7136,
                  "line": 181,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7155,
                  "line": 181,
                  "column": 22
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "username",
            {
              "name": "username",
              "propertyName": "username",
              "jsonName": "username",
              "number": 2,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7113,
                  "line": 180,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7132,
                  "line": 180,
                  "column": 22
                }
              }
            }
          ],
          [
            "password",
            {
              "name": "password",
              "propertyName": "password",
              "jsonName": "password",
              "number": 3,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7136,
                  "line": 181,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7155,
                  "line": 181,
                  "column": 22
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            2,
            {
              "name": "username",
              "propertyName": "username",
              "jsonName": "username",
              "number": 2,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7113,
                  "line": 180,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7132,
                  "line": 180,
                  "column": 22
                }
              }
            }
          ],
          [
            3,
            {
              "name": "password",
              "propertyName": "password",
              "jsonName": "password",
              "number": 3,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7136,
                  "line": 181,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7155,
                  "line": 181,
                  "column": 22
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 7091,
            "line": 179,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 7157,
            "line": 182,
            "column": 1
          },
          "leadingComments": "A message for doing simple auth."
        }
      }
    ],
    [
      "arrow.flight.protocol.Empty",
      {
        "fullName": "arrow.flight.protocol.Empty",
        "fields": [],
        "fieldsByName": new Map([]),
        "fieldsByPropertyName": new Map([]),
        "fieldsByNumber": new Map([]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 7160,
            "line": 184,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 7175,
            "line": 184,
            "column": 16
          }
        }
      }
    ],
    [
      "arrow.flight.protocol.ActionType",
      {
        "fullName": "arrow.flight.protocol.ActionType",
        "fields": [
          {
            "name": "type",
            "propertyName": "type",
            "jsonName": "type",
            "number": 1,
            "type": "string",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 7349,
                "line": 191,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 7364,
                "line": 191,
                "column": 18
              }
            }
          },
          {
            "name": "description",
            "propertyName": "description",
            "jsonName": "description",
            "number": 2,
            "type": "string",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 7368,
                "line": 192,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 7390,
                "line": 192,
                "column": 25
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "type",
            {
              "name": "type",
              "propertyName": "type",
              "jsonName": "type",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7349,
                  "line": 191,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7364,
                  "line": 191,
                  "column": 18
                }
              }
            }
          ],
          [
            "description",
            {
              "name": "description",
              "propertyName": "description",
              "jsonName": "description",
              "number": 2,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7368,
                  "line": 192,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7390,
                  "line": 192,
                  "column": 25
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "type",
            {
              "name": "type",
              "propertyName": "type",
              "jsonName": "type",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7349,
                  "line": 191,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7364,
                  "line": 191,
                  "column": 18
                }
              }
            }
          ],
          [
            "description",
            {
              "name": "description",
              "propertyName": "description",
              "jsonName": "description",
              "number": 2,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7368,
                  "line": 192,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7390,
                  "line": 192,
                  "column": 25
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "type",
              "propertyName": "type",
              "jsonName": "type",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7349,
                  "line": 191,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7364,
                  "line": 191,
                  "column": 18
                }
              }
            }
          ],
          [
            2,
            {
              "name": "description",
              "propertyName": "description",
              "jsonName": "description",
              "number": 2,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7368,
                  "line": 192,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7390,
                  "line": 192,
                  "column": 25
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 7326,
            "line": 190,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 7392,
            "line": 193,
            "column": 1
          },
          "leadingComments": "Describes an available action, including both the name used for execution\nalong with a short description of the purpose of the action."
        }
      }
    ],
    [
      "arrow.flight.protocol.Criteria",
      {
        "fullName": "arrow.flight.protocol.Criteria",
        "fields": [
          {
            "name": "expression",
            "propertyName": "expression",
            "jsonName": "expression",
            "number": 1,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 7535,
                "line": 200,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 7555,
                "line": 200,
                "column": 23
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "expression",
            {
              "name": "expression",
              "propertyName": "expression",
              "jsonName": "expression",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7535,
                  "line": 200,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7555,
                  "line": 200,
                  "column": 23
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "expression",
            {
              "name": "expression",
              "propertyName": "expression",
              "jsonName": "expression",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7535,
                  "line": 200,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7555,
                  "line": 200,
                  "column": 23
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "expression",
              "propertyName": "expression",
              "jsonName": "expression",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7535,
                  "line": 200,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7555,
                  "line": 200,
                  "column": 23
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 7514,
            "line": 199,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 7557,
            "line": 201,
            "column": 1
          },
          "leadingComments": "A service specific expression that can be used to return a limited set\nof available Arrow Flight streams."
        }
      }
    ],
    [
      "arrow.flight.protocol.Action",
      {
        "fullName": "arrow.flight.protocol.Action",
        "fields": [
          {
            "name": "type",
            "propertyName": "type",
            "jsonName": "type",
            "number": 1,
            "type": "string",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 7632,
                "line": 207,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 7647,
                "line": 207,
                "column": 18
              }
            }
          },
          {
            "name": "body",
            "propertyName": "body",
            "jsonName": "body",
            "number": 2,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 7651,
                "line": 208,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 7665,
                "line": 208,
                "column": 17
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "type",
            {
              "name": "type",
              "propertyName": "type",
              "jsonName": "type",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7632,
                  "line": 207,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7647,
                  "line": 207,
                  "column": 18
                }
              }
            }
          ],
          [
            "body",
            {
              "name": "body",
              "propertyName": "body",
              "jsonName": "body",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7651,
                  "line": 208,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7665,
                  "line": 208,
                  "column": 17
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "type",
            {
              "name": "type",
              "propertyName": "type",
              "jsonName": "type",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7632,
                  "line": 207,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7647,
                  "line": 207,
                  "column": 18
                }
              }
            }
          ],
          [
            "body",
            {
              "name": "body",
              "propertyName": "body",
              "jsonName": "body",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7651,
                  "line": 208,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7665,
                  "line": 208,
                  "column": 17
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "type",
              "propertyName": "type",
              "jsonName": "type",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7632,
                  "line": 207,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7647,
                  "line": 207,
                  "column": 18
                }
              }
            }
          ],
          [
            2,
            {
              "name": "body",
              "propertyName": "body",
              "jsonName": "body",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7651,
                  "line": 208,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7665,
                  "line": 208,
                  "column": 17
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 7613,
            "line": 206,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 7667,
            "line": 209,
            "column": 1
          },
          "leadingComments": "An opaque action specific for the service."
        }
      }
    ],
    [
      "arrow.flight.protocol.Result",
      {
        "fullName": "arrow.flight.protocol.Result",
        "fields": [
          {
            "name": "body",
            "propertyName": "body",
            "jsonName": "body",
            "number": 1,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 7752,
                "line": 215,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 7766,
                "line": 215,
                "column": 17
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "body",
            {
              "name": "body",
              "propertyName": "body",
              "jsonName": "body",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7752,
                  "line": 215,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7766,
                  "line": 215,
                  "column": 17
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "body",
            {
              "name": "body",
              "propertyName": "body",
              "jsonName": "body",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7752,
                  "line": 215,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7766,
                  "line": 215,
                  "column": 17
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "body",
              "propertyName": "body",
              "jsonName": "body",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 7752,
                  "line": 215,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 7766,
                  "line": 215,
                  "column": 17
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 7733,
            "line": 214,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 7768,
            "line": 216,
            "column": 1
          },
          "leadingComments": "An opaque result returned after executing an action."
        }
      }
    ],
    [
      "arrow.flight.protocol.SchemaResult",
      {
        "fullName": "arrow.flight.protocol.SchemaResult",
        "fields": [
          {
            "name": "schema",
            "propertyName": "schema",
            "jsonName": "schema",
            "number": 1,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 8052,
                "line": 226,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 8068,
                "line": 226,
                "column": 19
              },
              "leadingComments": "The schema of the dataset in its IPC form:\n  4 bytes - an optional IPC_CONTINUATION_TOKEN prefix\n  4 bytes - the byte length of the payload\n  a flatbuffer Message whose header is the Schema"
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "schema",
            {
              "name": "schema",
              "propertyName": "schema",
              "jsonName": "schema",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8052,
                  "line": 226,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8068,
                  "line": 226,
                  "column": 19
                },
                "leadingComments": "The schema of the dataset in its IPC form:\n  4 bytes - an optional IPC_CONTINUATION_TOKEN prefix\n  4 bytes - the byte length of the payload\n  a flatbuffer Message whose header is the Schema"
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "schema",
            {
              "name": "schema",
              "propertyName": "schema",
              "jsonName": "schema",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8052,
                  "line": 226,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8068,
                  "line": 226,
                  "column": 19
                },
                "leadingComments": "The schema of the dataset in its IPC form:\n  4 bytes - an optional IPC_CONTINUATION_TOKEN prefix\n  4 bytes - the byte length of the payload\n  a flatbuffer Message whose header is the Schema"
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "schema",
              "propertyName": "schema",
              "jsonName": "schema",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8052,
                  "line": 226,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8068,
                  "line": 226,
                  "column": 19
                },
                "leadingComments": "The schema of the dataset in its IPC form:\n  4 bytes - an optional IPC_CONTINUATION_TOKEN prefix\n  4 bytes - the byte length of the payload\n  a flatbuffer Message whose header is the Schema"
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 7817,
            "line": 221,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 8070,
            "line": 227,
            "column": 1
          },
          "leadingComments": "Wrap the result of a getSchema call"
        }
      }
    ],
    [
      "arrow.flight.protocol.FlightDescriptor",
      {
        "fullName": "arrow.flight.protocol.FlightDescriptor",
        "fields": [
          {
            "name": "type",
            "propertyName": "type",
            "jsonName": "type",
            "number": 1,
            "type": {
              "enum": "arrow.flight.protocol.FlightDescriptor.DescriptorType"
            },
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 8714,
                "line": 256,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 8737,
                "line": 256,
                "column": 26
              }
            }
          },
          {
            "name": "cmd",
            "propertyName": "cmd",
            "jsonName": "cmd",
            "number": 2,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 8843,
                "line": 262,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 8856,
                "line": 262,
                "column": 16
              },
              "leadingComments": "Opaque value used to express a command. Should only be defined when\ntype = CMD."
            }
          },
          {
            "name": "path",
            "propertyName": "path",
            "jsonName": "path",
            "number": 3,
            "type": "string",
            "label": "repeated",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 8973,
                "line": 268,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 8997,
                "line": 268,
                "column": 27
              },
              "leadingComments": "List of strings identifying a particular dataset. Should only be defined\nwhen type = PATH."
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "type",
            {
              "name": "type",
              "propertyName": "type",
              "jsonName": "type",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.FlightDescriptor.DescriptorType"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8714,
                  "line": 256,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8737,
                  "line": 256,
                  "column": 26
                }
              }
            }
          ],
          [
            "cmd",
            {
              "name": "cmd",
              "propertyName": "cmd",
              "jsonName": "cmd",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8843,
                  "line": 262,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8856,
                  "line": 262,
                  "column": 16
                },
                "leadingComments": "Opaque value used to express a command. Should only be defined when\ntype = CMD."
              }
            }
          ],
          [
            "path",
            {
              "name": "path",
              "propertyName": "path",
              "jsonName": "path",
              "number": 3,
              "type": "string",
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8973,
                  "line": 268,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8997,
                  "line": 268,
                  "column": 27
                },
                "leadingComments": "List of strings identifying a particular dataset. Should only be defined\nwhen type = PATH."
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "type",
            {
              "name": "type",
              "propertyName": "type",
              "jsonName": "type",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.FlightDescriptor.DescriptorType"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8714,
                  "line": 256,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8737,
                  "line": 256,
                  "column": 26
                }
              }
            }
          ],
          [
            "cmd",
            {
              "name": "cmd",
              "propertyName": "cmd",
              "jsonName": "cmd",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8843,
                  "line": 262,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8856,
                  "line": 262,
                  "column": 16
                },
                "leadingComments": "Opaque value used to express a command. Should only be defined when\ntype = CMD."
              }
            }
          ],
          [
            "path",
            {
              "name": "path",
              "propertyName": "path",
              "jsonName": "path",
              "number": 3,
              "type": "string",
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8973,
                  "line": 268,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8997,
                  "line": 268,
                  "column": 27
                },
                "leadingComments": "List of strings identifying a particular dataset. Should only be defined\nwhen type = PATH."
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "type",
              "propertyName": "type",
              "jsonName": "type",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.FlightDescriptor.DescriptorType"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8714,
                  "line": 256,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8737,
                  "line": 256,
                  "column": 26
                }
              }
            }
          ],
          [
            2,
            {
              "name": "cmd",
              "propertyName": "cmd",
              "jsonName": "cmd",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8843,
                  "line": 262,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8856,
                  "line": 262,
                  "column": 16
                },
                "leadingComments": "Opaque value used to express a command. Should only be defined when\ntype = CMD."
              }
            }
          ],
          [
            3,
            {
              "name": "path",
              "propertyName": "path",
              "jsonName": "path",
              "number": 3,
              "type": "string",
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 8973,
                  "line": 268,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 8997,
                  "line": 268,
                  "column": 27
                },
                "leadingComments": "List of strings identifying a particular dataset. Should only be defined\nwhen type = PATH."
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 8228,
            "line": 233,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 8999,
            "line": 269,
            "column": 1
          },
          "leadingComments": "The name or tag for a Flight. May be used as a way to retrieve or generate\na flight or be used to expose a set of previously defined flights."
        }
      }
    ],
    [
      "arrow.flight.protocol.FlightInfo",
      {
        "fullName": "arrow.flight.protocol.FlightInfo",
        "fields": [
          {
            "name": "schema",
            "propertyName": "schema",
            "jsonName": "schema",
            "number": 1,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 9377,
                "line": 280,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 9393,
                "line": 280,
                "column": 19
              },
              "leadingComments": "The schema of the dataset in its IPC form:\n  4 bytes - an optional IPC_CONTINUATION_TOKEN prefix\n  4 bytes - the byte length of the payload\n  a flatbuffer Message whose header is the Schema"
            }
          },
          {
            "name": "flight_descriptor",
            "propertyName": "flightDescriptor",
            "jsonName": "flightDescriptor",
            "number": 2,
            "type": {
              "message": "arrow.flight.protocol.FlightDescriptor"
            },
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 9456,
                "line": 285,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 9494,
                "line": 285,
                "column": 41
              },
              "leadingComments": "The descriptor associated with this info."
            }
          },
          {
            "name": "endpoint",
            "propertyName": "endpoint",
            "jsonName": "endpoint",
            "number": 3,
            "type": {
              "message": "arrow.flight.protocol.FlightEndpoint"
            },
            "label": "repeated",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 10490,
                "line": 311,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 10526,
                "line": 311,
                "column": 39
              },
              "leadingComments": "A list of endpoints associated with the flight. To consume the\nwhole flight, all endpoints (and hence all Tickets) must be\nconsumed. Endpoints can be consumed in any order.\n\nIn other words, an application can use multiple endpoints to\nrepresent partitioned data.\n\nIf the returned data has an ordering, an application can use\n\"FlightInfo.ordered = true\" or should return all data in a\nsingle endpoint. Otherwise, there is no ordering defined on\nendpoints or the data within.\n\nA client can read ordered data by reading data from returned\nendpoints, in order, from front to back.\n\nNote that a client may ignore \"FlightInfo.ordered = true\". If an\nordering is important for an application, an application must\nchoose one of them:\n\n* An application requires that all clients must read data in\n  returned endpoints order.\n* An application must return all data in a single endpoint."
            }
          },
          {
            "name": "total_records",
            "propertyName": "totalRecords",
            "jsonName": "totalRecords",
            "number": 4,
            "type": "int64",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 10564,
                "line": 314,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 10587,
                "line": 314,
                "column": 26
              },
              "leadingComments": "Set these to -1 if unknown."
            }
          },
          {
            "name": "total_bytes",
            "propertyName": "totalBytes",
            "jsonName": "totalBytes",
            "number": 5,
            "type": "int64",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 10591,
                "line": 315,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 10612,
                "line": 315,
                "column": 24
              }
            }
          },
          {
            "name": "ordered",
            "propertyName": "ordered",
            "jsonName": "ordered",
            "number": 6,
            "type": "bool",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 10684,
                "line": 320,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 10700,
                "line": 320,
                "column": 19
              },
              "leadingComments": "FlightEndpoints are in the same order as the data."
            }
          },
          {
            "name": "app_metadata",
            "propertyName": "appMetadata",
            "jsonName": "appMetadata",
            "number": 7,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 11070,
                "line": 331,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 11092,
                "line": 331,
                "column": 25
              },
              "leadingComments": "Application-defined metadata.\n\nThere is no inherent or required relationship between this\nand the app_metadata fields in the FlightEndpoints or resulting\nFlightData messages. Since this metadata is application-defined,\na given application could define there to be a relationship,\nbut there is none required by the spec."
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "schema",
            {
              "name": "schema",
              "propertyName": "schema",
              "jsonName": "schema",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 9377,
                  "line": 280,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 9393,
                  "line": 280,
                  "column": 19
                },
                "leadingComments": "The schema of the dataset in its IPC form:\n  4 bytes - an optional IPC_CONTINUATION_TOKEN prefix\n  4 bytes - the byte length of the payload\n  a flatbuffer Message whose header is the Schema"
              }
            }
          ],
          [
            "flight_descriptor",
            {
              "name": "flight_descriptor",
              "propertyName": "flightDescriptor",
              "jsonName": "flightDescriptor",
              "number": 2,
              "type": {
                "message": "arrow.flight.protocol.FlightDescriptor"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 9456,
                  "line": 285,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 9494,
                  "line": 285,
                  "column": 41
                },
                "leadingComments": "The descriptor associated with this info."
              }
            }
          ],
          [
            "endpoint",
            {
              "name": "endpoint",
              "propertyName": "endpoint",
              "jsonName": "endpoint",
              "number": 3,
              "type": {
                "message": "arrow.flight.protocol.FlightEndpoint"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10490,
                  "line": 311,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10526,
                  "line": 311,
                  "column": 39
                },
                "leadingComments": "A list of endpoints associated with the flight. To consume the\nwhole flight, all endpoints (and hence all Tickets) must be\nconsumed. Endpoints can be consumed in any order.\n\nIn other words, an application can use multiple endpoints to\nrepresent partitioned data.\n\nIf the returned data has an ordering, an application can use\n\"FlightInfo.ordered = true\" or should return all data in a\nsingle endpoint. Otherwise, there is no ordering defined on\nendpoints or the data within.\n\nA client can read ordered data by reading data from returned\nendpoints, in order, from front to back.\n\nNote that a client may ignore \"FlightInfo.ordered = true\". If an\nordering is important for an application, an application must\nchoose one of them:\n\n* An application requires that all clients must read data in\n  returned endpoints order.\n* An application must return all data in a single endpoint."
              }
            }
          ],
          [
            "total_records",
            {
              "name": "total_records",
              "propertyName": "totalRecords",
              "jsonName": "totalRecords",
              "number": 4,
              "type": "int64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10564,
                  "line": 314,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10587,
                  "line": 314,
                  "column": 26
                },
                "leadingComments": "Set these to -1 if unknown."
              }
            }
          ],
          [
            "total_bytes",
            {
              "name": "total_bytes",
              "propertyName": "totalBytes",
              "jsonName": "totalBytes",
              "number": 5,
              "type": "int64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10591,
                  "line": 315,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10612,
                  "line": 315,
                  "column": 24
                }
              }
            }
          ],
          [
            "ordered",
            {
              "name": "ordered",
              "propertyName": "ordered",
              "jsonName": "ordered",
              "number": 6,
              "type": "bool",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10684,
                  "line": 320,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10700,
                  "line": 320,
                  "column": 19
                },
                "leadingComments": "FlightEndpoints are in the same order as the data."
              }
            }
          ],
          [
            "app_metadata",
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 7,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 11070,
                  "line": 331,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 11092,
                  "line": 331,
                  "column": 25
                },
                "leadingComments": "Application-defined metadata.\n\nThere is no inherent or required relationship between this\nand the app_metadata fields in the FlightEndpoints or resulting\nFlightData messages. Since this metadata is application-defined,\na given application could define there to be a relationship,\nbut there is none required by the spec."
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "schema",
            {
              "name": "schema",
              "propertyName": "schema",
              "jsonName": "schema",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 9377,
                  "line": 280,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 9393,
                  "line": 280,
                  "column": 19
                },
                "leadingComments": "The schema of the dataset in its IPC form:\n  4 bytes - an optional IPC_CONTINUATION_TOKEN prefix\n  4 bytes - the byte length of the payload\n  a flatbuffer Message whose header is the Schema"
              }
            }
          ],
          [
            "flightDescriptor",
            {
              "name": "flight_descriptor",
              "propertyName": "flightDescriptor",
              "jsonName": "flightDescriptor",
              "number": 2,
              "type": {
                "message": "arrow.flight.protocol.FlightDescriptor"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 9456,
                  "line": 285,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 9494,
                  "line": 285,
                  "column": 41
                },
                "leadingComments": "The descriptor associated with this info."
              }
            }
          ],
          [
            "endpoint",
            {
              "name": "endpoint",
              "propertyName": "endpoint",
              "jsonName": "endpoint",
              "number": 3,
              "type": {
                "message": "arrow.flight.protocol.FlightEndpoint"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10490,
                  "line": 311,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10526,
                  "line": 311,
                  "column": 39
                },
                "leadingComments": "A list of endpoints associated with the flight. To consume the\nwhole flight, all endpoints (and hence all Tickets) must be\nconsumed. Endpoints can be consumed in any order.\n\nIn other words, an application can use multiple endpoints to\nrepresent partitioned data.\n\nIf the returned data has an ordering, an application can use\n\"FlightInfo.ordered = true\" or should return all data in a\nsingle endpoint. Otherwise, there is no ordering defined on\nendpoints or the data within.\n\nA client can read ordered data by reading data from returned\nendpoints, in order, from front to back.\n\nNote that a client may ignore \"FlightInfo.ordered = true\". If an\nordering is important for an application, an application must\nchoose one of them:\n\n* An application requires that all clients must read data in\n  returned endpoints order.\n* An application must return all data in a single endpoint."
              }
            }
          ],
          [
            "totalRecords",
            {
              "name": "total_records",
              "propertyName": "totalRecords",
              "jsonName": "totalRecords",
              "number": 4,
              "type": "int64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10564,
                  "line": 314,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10587,
                  "line": 314,
                  "column": 26
                },
                "leadingComments": "Set these to -1 if unknown."
              }
            }
          ],
          [
            "totalBytes",
            {
              "name": "total_bytes",
              "propertyName": "totalBytes",
              "jsonName": "totalBytes",
              "number": 5,
              "type": "int64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10591,
                  "line": 315,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10612,
                  "line": 315,
                  "column": 24
                }
              }
            }
          ],
          [
            "ordered",
            {
              "name": "ordered",
              "propertyName": "ordered",
              "jsonName": "ordered",
              "number": 6,
              "type": "bool",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10684,
                  "line": 320,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10700,
                  "line": 320,
                  "column": 19
                },
                "leadingComments": "FlightEndpoints are in the same order as the data."
              }
            }
          ],
          [
            "appMetadata",
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 7,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 11070,
                  "line": 331,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 11092,
                  "line": 331,
                  "column": 25
                },
                "leadingComments": "Application-defined metadata.\n\nThere is no inherent or required relationship between this\nand the app_metadata fields in the FlightEndpoints or resulting\nFlightData messages. Since this metadata is application-defined,\na given application could define there to be a relationship,\nbut there is none required by the spec."
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "schema",
              "propertyName": "schema",
              "jsonName": "schema",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 9377,
                  "line": 280,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 9393,
                  "line": 280,
                  "column": 19
                },
                "leadingComments": "The schema of the dataset in its IPC form:\n  4 bytes - an optional IPC_CONTINUATION_TOKEN prefix\n  4 bytes - the byte length of the payload\n  a flatbuffer Message whose header is the Schema"
              }
            }
          ],
          [
            2,
            {
              "name": "flight_descriptor",
              "propertyName": "flightDescriptor",
              "jsonName": "flightDescriptor",
              "number": 2,
              "type": {
                "message": "arrow.flight.protocol.FlightDescriptor"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 9456,
                  "line": 285,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 9494,
                  "line": 285,
                  "column": 41
                },
                "leadingComments": "The descriptor associated with this info."
              }
            }
          ],
          [
            3,
            {
              "name": "endpoint",
              "propertyName": "endpoint",
              "jsonName": "endpoint",
              "number": 3,
              "type": {
                "message": "arrow.flight.protocol.FlightEndpoint"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10490,
                  "line": 311,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10526,
                  "line": 311,
                  "column": 39
                },
                "leadingComments": "A list of endpoints associated with the flight. To consume the\nwhole flight, all endpoints (and hence all Tickets) must be\nconsumed. Endpoints can be consumed in any order.\n\nIn other words, an application can use multiple endpoints to\nrepresent partitioned data.\n\nIf the returned data has an ordering, an application can use\n\"FlightInfo.ordered = true\" or should return all data in a\nsingle endpoint. Otherwise, there is no ordering defined on\nendpoints or the data within.\n\nA client can read ordered data by reading data from returned\nendpoints, in order, from front to back.\n\nNote that a client may ignore \"FlightInfo.ordered = true\". If an\nordering is important for an application, an application must\nchoose one of them:\n\n* An application requires that all clients must read data in\n  returned endpoints order.\n* An application must return all data in a single endpoint."
              }
            }
          ],
          [
            4,
            {
              "name": "total_records",
              "propertyName": "totalRecords",
              "jsonName": "totalRecords",
              "number": 4,
              "type": "int64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10564,
                  "line": 314,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10587,
                  "line": 314,
                  "column": 26
                },
                "leadingComments": "Set these to -1 if unknown."
              }
            }
          ],
          [
            5,
            {
              "name": "total_bytes",
              "propertyName": "totalBytes",
              "jsonName": "totalBytes",
              "number": 5,
              "type": "int64",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10591,
                  "line": 315,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10612,
                  "line": 315,
                  "column": 24
                }
              }
            }
          ],
          [
            6,
            {
              "name": "ordered",
              "propertyName": "ordered",
              "jsonName": "ordered",
              "number": 6,
              "type": "bool",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 10684,
                  "line": 320,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 10700,
                  "line": 320,
                  "column": 19
                },
                "leadingComments": "FlightEndpoints are in the same order as the data."
              }
            }
          ],
          [
            7,
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 7,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 11070,
                  "line": 331,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 11092,
                  "line": 331,
                  "column": 25
                },
                "leadingComments": "Application-defined metadata.\n\nThere is no inherent or required relationship between this\nand the app_metadata fields in the FlightEndpoints or resulting\nFlightData messages. Since this metadata is application-defined,\na given application could define there to be a relationship,\nbut there is none required by the spec."
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 9144,
            "line": 275,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 11094,
            "line": 332,
            "column": 1
          },
          "leadingComments": "The access coordinates for retrieval of a dataset. With a FlightInfo, a\nconsumer is able to determine how to retrieve a dataset."
        }
      }
    ],
    [
      "arrow.flight.protocol.PollInfo",
      {
        "fullName": "arrow.flight.protocol.PollInfo",
        "fields": [
          {
            "name": "info",
            "propertyName": "info",
            "jsonName": "info",
            "number": 1,
            "type": {
              "message": "arrow.flight.protocol.FlightInfo"
            },
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 11793,
                "line": 356,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 11812,
                "line": 356,
                "column": 22
              },
              "leadingComments": "The currently available results.\n\nIf \"flight_descriptor\" is not specified, the query is complete\nand \"info\" specifies all results. Otherwise, \"info\" contains\npartial query results.\n\nNote that each PollInfo response contains a complete\nFlightInfo (not just the delta between the previous and current\nFlightInfo).\n\nSubsequent PollInfo responses may only append new endpoints to\ninfo.\n\nClients can begin fetching results via DoGet(Ticket) with the\nticket in the info before the query is\ncompleted. FlightInfo.ordered is also valid."
            }
          },
          {
            "name": "flight_descriptor",
            "propertyName": "flightDescriptor",
            "jsonName": "flightDescriptor",
            "number": 2,
            "type": {
              "message": "arrow.flight.protocol.FlightDescriptor"
            },
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 11925,
                "line": 362,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 11963,
                "line": 362,
                "column": 41
              },
              "leadingComments": "The descriptor the client should use on the next try.\nIf unset, the query is complete."
            }
          },
          {
            "name": "progress",
            "propertyName": "progress",
            "jsonName": "progress",
            "number": 3,
            "type": "double",
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 12105,
                "line": 368,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 12133,
                "line": 368,
                "column": 31
              },
              "leadingComments": "Query progress. If known, must be in [0.0, 1.0] but need not be\nmonotonic or nondecreasing. If unknown, do not set."
            }
          },
          {
            "name": "expiration_time",
            "propertyName": "expirationTime",
            "jsonName": "expirationTime",
            "number": 4,
            "type": {
              "message": "google.protobuf.Timestamp"
            },
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 12357,
                "line": 375,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 12402,
                "line": 375,
                "column": 48
              },
              "leadingComments": "Expiration time for this request. After this passes, the server\nmight not accept the retry descriptor anymore (and the query may\nbe cancelled). This may be updated on a call to PollFlightInfo."
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "info",
            {
              "name": "info",
              "propertyName": "info",
              "jsonName": "info",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightInfo"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 11793,
                  "line": 356,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 11812,
                  "line": 356,
                  "column": 22
                },
                "leadingComments": "The currently available results.\n\nIf \"flight_descriptor\" is not specified, the query is complete\nand \"info\" specifies all results. Otherwise, \"info\" contains\npartial query results.\n\nNote that each PollInfo response contains a complete\nFlightInfo (not just the delta between the previous and current\nFlightInfo).\n\nSubsequent PollInfo responses may only append new endpoints to\ninfo.\n\nClients can begin fetching results via DoGet(Ticket) with the\nticket in the info before the query is\ncompleted. FlightInfo.ordered is also valid."
              }
            }
          ],
          [
            "flight_descriptor",
            {
              "name": "flight_descriptor",
              "propertyName": "flightDescriptor",
              "jsonName": "flightDescriptor",
              "number": 2,
              "type": {
                "message": "arrow.flight.protocol.FlightDescriptor"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 11925,
                  "line": 362,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 11963,
                  "line": 362,
                  "column": 41
                },
                "leadingComments": "The descriptor the client should use on the next try.\nIf unset, the query is complete."
              }
            }
          ],
          [
            "progress",
            {
              "name": "progress",
              "propertyName": "progress",
              "jsonName": "progress",
              "number": 3,
              "type": "double",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 12105,
                  "line": 368,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 12133,
                  "line": 368,
                  "column": 31
                },
                "leadingComments": "Query progress. If known, must be in [0.0, 1.0] but need not be\nmonotonic or nondecreasing. If unknown, do not set."
              }
            }
          ],
          [
            "expiration_time",
            {
              "name": "expiration_time",
              "propertyName": "expirationTime",
              "jsonName": "expirationTime",
              "number": 4,
              "type": {
                "message": "google.protobuf.Timestamp"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 12357,
                  "line": 375,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 12402,
                  "line": 375,
                  "column": 48
                },
                "leadingComments": "Expiration time for this request. After this passes, the server\nmight not accept the retry descriptor anymore (and the query may\nbe cancelled). This may be updated on a call to PollFlightInfo."
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "info",
            {
              "name": "info",
              "propertyName": "info",
              "jsonName": "info",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightInfo"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 11793,
                  "line": 356,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 11812,
                  "line": 356,
                  "column": 22
                },
                "leadingComments": "The currently available results.\n\nIf \"flight_descriptor\" is not specified, the query is complete\nand \"info\" specifies all results. Otherwise, \"info\" contains\npartial query results.\n\nNote that each PollInfo response contains a complete\nFlightInfo (not just the delta between the previous and current\nFlightInfo).\n\nSubsequent PollInfo responses may only append new endpoints to\ninfo.\n\nClients can begin fetching results via DoGet(Ticket) with the\nticket in the info before the query is\ncompleted. FlightInfo.ordered is also valid."
              }
            }
          ],
          [
            "flightDescriptor",
            {
              "name": "flight_descriptor",
              "propertyName": "flightDescriptor",
              "jsonName": "flightDescriptor",
              "number": 2,
              "type": {
                "message": "arrow.flight.protocol.FlightDescriptor"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 11925,
                  "line": 362,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 11963,
                  "line": 362,
                  "column": 41
                },
                "leadingComments": "The descriptor the client should use on the next try.\nIf unset, the query is complete."
              }
            }
          ],
          [
            "progress",
            {
              "name": "progress",
              "propertyName": "progress",
              "jsonName": "progress",
              "number": 3,
              "type": "double",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 12105,
                  "line": 368,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 12133,
                  "line": 368,
                  "column": 31
                },
                "leadingComments": "Query progress. If known, must be in [0.0, 1.0] but need not be\nmonotonic or nondecreasing. If unknown, do not set."
              }
            }
          ],
          [
            "expirationTime",
            {
              "name": "expiration_time",
              "propertyName": "expirationTime",
              "jsonName": "expirationTime",
              "number": 4,
              "type": {
                "message": "google.protobuf.Timestamp"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 12357,
                  "line": 375,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 12402,
                  "line": 375,
                  "column": 48
                },
                "leadingComments": "Expiration time for this request. After this passes, the server\nmight not accept the retry descriptor anymore (and the query may\nbe cancelled). This may be updated on a call to PollFlightInfo."
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "info",
              "propertyName": "info",
              "jsonName": "info",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightInfo"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 11793,
                  "line": 356,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 11812,
                  "line": 356,
                  "column": 22
                },
                "leadingComments": "The currently available results.\n\nIf \"flight_descriptor\" is not specified, the query is complete\nand \"info\" specifies all results. Otherwise, \"info\" contains\npartial query results.\n\nNote that each PollInfo response contains a complete\nFlightInfo (not just the delta between the previous and current\nFlightInfo).\n\nSubsequent PollInfo responses may only append new endpoints to\ninfo.\n\nClients can begin fetching results via DoGet(Ticket) with the\nticket in the info before the query is\ncompleted. FlightInfo.ordered is also valid."
              }
            }
          ],
          [
            2,
            {
              "name": "flight_descriptor",
              "propertyName": "flightDescriptor",
              "jsonName": "flightDescriptor",
              "number": 2,
              "type": {
                "message": "arrow.flight.protocol.FlightDescriptor"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 11925,
                  "line": 362,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 11963,
                  "line": 362,
                  "column": 41
                },
                "leadingComments": "The descriptor the client should use on the next try.\nIf unset, the query is complete."
              }
            }
          ],
          [
            3,
            {
              "name": "progress",
              "propertyName": "progress",
              "jsonName": "progress",
              "number": 3,
              "type": "double",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 12105,
                  "line": 368,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 12133,
                  "line": 368,
                  "column": 31
                },
                "leadingComments": "Query progress. If known, must be in [0.0, 1.0] but need not be\nmonotonic or nondecreasing. If unknown, do not set."
              }
            }
          ],
          [
            4,
            {
              "name": "expiration_time",
              "propertyName": "expirationTime",
              "jsonName": "expirationTime",
              "number": 4,
              "type": {
                "message": "google.protobuf.Timestamp"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 12357,
                  "line": 375,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 12402,
                  "line": 375,
                  "column": 48
                },
                "leadingComments": "Expiration time for this request. After this passes, the server\nmight not accept the retry descriptor anymore (and the query may\nbe cancelled). This may be updated on a call to PollFlightInfo."
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 11156,
            "line": 337,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 12404,
            "line": 376,
            "column": 1
          },
          "leadingComments": "The information to process a long-running query."
        }
      }
    ],
    [
      "arrow.flight.protocol.CancelFlightInfoRequest",
      {
        "fullName": "arrow.flight.protocol.CancelFlightInfoRequest",
        "fields": [
          {
            "name": "info",
            "propertyName": "info",
            "jsonName": "info",
            "number": 1,
            "type": {
              "message": "arrow.flight.protocol.FlightInfo"
            },
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 12548,
                "line": 384,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 12567,
                "line": 384,
                "column": 22
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "info",
            {
              "name": "info",
              "propertyName": "info",
              "jsonName": "info",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightInfo"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 12548,
                  "line": 384,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 12567,
                  "line": 384,
                  "column": 22
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "info",
            {
              "name": "info",
              "propertyName": "info",
              "jsonName": "info",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightInfo"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 12548,
                  "line": 384,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 12567,
                  "line": 384,
                  "column": 22
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "info",
              "propertyName": "info",
              "jsonName": "info",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightInfo"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 12548,
                  "line": 384,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 12567,
                  "line": 384,
                  "column": 22
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 12512,
            "line": 383,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 12569,
            "line": 385,
            "column": 1
          },
          "leadingComments": "The request of the CancelFlightInfo action.\n\nThe request should be stored in Action.body."
        }
      }
    ],
    [
      "arrow.flight.protocol.CancelFlightInfoResult",
      {
        "fullName": "arrow.flight.protocol.CancelFlightInfoResult",
        "fields": [
          {
            "name": "status",
            "propertyName": "status",
            "jsonName": "status",
            "number": 1,
            "type": {
              "enum": "arrow.flight.protocol.CancelStatus"
            },
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 13470,
                "line": 414,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 13493,
                "line": 414,
                "column": 26
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "status",
            {
              "name": "status",
              "propertyName": "status",
              "jsonName": "status",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.CancelStatus"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 13470,
                  "line": 414,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 13493,
                  "line": 414,
                  "column": 26
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "status",
            {
              "name": "status",
              "propertyName": "status",
              "jsonName": "status",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.CancelStatus"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 13470,
                  "line": 414,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 13493,
                  "line": 414,
                  "column": 26
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "status",
              "propertyName": "status",
              "jsonName": "status",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.CancelStatus"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 13470,
                  "line": 414,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 13493,
                  "line": 414,
                  "column": 26
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 13435,
            "line": 413,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 13495,
            "line": 415,
            "column": 1
          },
          "leadingComments": "The result of the CancelFlightInfo action.\n\nThe result should be stored in Result.body."
        }
      }
    ],
    [
      "arrow.flight.protocol.Ticket",
      {
        "fullName": "arrow.flight.protocol.Ticket",
        "fields": [
          {
            "name": "ticket",
            "propertyName": "ticket",
            "jsonName": "ticket",
            "number": 1,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 13730,
                "line": 425,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 13746,
                "line": 425,
                "column": 19
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "ticket",
            {
              "name": "ticket",
              "propertyName": "ticket",
              "jsonName": "ticket",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 13730,
                  "line": 425,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 13746,
                  "line": 425,
                  "column": 19
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "ticket",
            {
              "name": "ticket",
              "propertyName": "ticket",
              "jsonName": "ticket",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 13730,
                  "line": 425,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 13746,
                  "line": 425,
                  "column": 19
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "ticket",
              "propertyName": "ticket",
              "jsonName": "ticket",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 13730,
                  "line": 425,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 13746,
                  "line": 425,
                  "column": 19
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 13711,
            "line": 424,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 13748,
            "line": 426,
            "column": 1
          },
          "leadingComments": "An opaque identifier that the service can use to retrieve a particular\nportion of a stream.\n\nTickets are meant to be single use. It is an error/application-defined\nbehavior to reuse a ticket."
        }
      }
    ],
    [
      "arrow.flight.protocol.Location",
      {
        "fullName": "arrow.flight.protocol.Location",
        "fields": [
          {
            "name": "uri",
            "propertyName": "uri",
            "jsonName": "uri",
            "number": 1,
            "type": "string",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 16068,
                "line": 466,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 16082,
                "line": 466,
                "column": 17
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "uri",
            {
              "name": "uri",
              "propertyName": "uri",
              "jsonName": "uri",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 16068,
                  "line": 466,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 16082,
                  "line": 466,
                  "column": 17
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "uri",
            {
              "name": "uri",
              "propertyName": "uri",
              "jsonName": "uri",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 16068,
                  "line": 466,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 16082,
                  "line": 466,
                  "column": 17
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "uri",
              "propertyName": "uri",
              "jsonName": "uri",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 16068,
                  "line": 466,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 16082,
                  "line": 466,
                  "column": 17
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 16047,
            "line": 465,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 16084,
            "line": 467,
            "column": 1
          },
          "leadingComments": "A location to retrieve a particular stream from. This URI should be one of\nthe following:\n - An empty string or the string 'arrow-flight-reuse-connection://?':\n   indicating that the ticket can be redeemed on the service where the\n   ticket was generated via a DoGet request.\n - A valid grpc URI (grpc://, grpc+tls://, grpc+unix://, etc.):\n   indicating that the ticket can be redeemed on the service at the given\n   URI via a DoGet request.\n - A valid HTTP URI (http://, https://, etc.):\n   indicating that the client should perform a GET request against the\n   given URI to retrieve the stream. The ticket should be empty\n   in this case and should be ignored by the client. Cloud object storage\n   can be utilized by presigned URLs or mediating the auth separately and\n   returning the full URL (e.g. https://amzn-s3-demo-bucket.s3.us-west-2.amazonaws.com/...).\n\nWe allow non-Flight URIs for the purpose of allowing Flight services to indicate that\nresults can be downloaded in formats other than Arrow (such as Parquet) or to allow\ndirect fetching of results from a URI to reduce excess copying and data movement.\nIn these cases, the following conventions should be followed by servers and clients:\n\n - Unless otherwise specified by the 'Content-Type' header of the response,\n   a client should assume the response is using the Arrow IPC Streaming format.\n   Usage of an IANA media type like 'application/octet-stream' should be assumed to\n   be using the Arrow IPC Streaming format.\n - The server may allow the client to choose a specific response format by\n   specifying an 'Accept' header in the request, such as 'application/vnd.apache.parquet'\n   or 'application/vnd.apache.arrow.stream'. If multiple types are requested and\n   supported by the server, the choice of which to use is server-specific. If\n   none of the requested content-types are supported, the server may respond with\n   either 406 (Not Acceptable) or 415 (Unsupported Media Type), or successfully\n   respond with a different format that it does support along with the correct\n   'Content-Type' header.\n\nNote: new schemes may be proposed in the future to allow for more flexibility based\non community requests."
        }
      }
    ],
    [
      "arrow.flight.protocol.FlightEndpoint",
      {
        "fullName": "arrow.flight.protocol.FlightEndpoint",
        "fields": [
          {
            "name": "ticket",
            "propertyName": "ticket",
            "jsonName": "ticket",
            "number": 1,
            "type": {
              "message": "arrow.flight.protocol.Ticket"
            },
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 16232,
                "line": 477,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 16249,
                "line": 477,
                "column": 20
              },
              "leadingComments": "Token used to retrieve this stream."
            }
          },
          {
            "name": "location",
            "propertyName": "location",
            "jsonName": "location",
            "number": 2,
            "type": {
              "message": "arrow.flight.protocol.Location"
            },
            "label": "repeated",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 17264,
                "line": 499,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 17294,
                "line": 499,
                "column": 33
              },
              "leadingComments": "A list of URIs where this ticket can be redeemed via DoGet().\n\nIf the list is empty, the expectation is that the ticket can only\nbe redeemed on the current service where the ticket was\ngenerated.\n\nIf the list is not empty, the expectation is that the ticket can be\nredeemed at any of the locations, and that the data returned will be\nequivalent. In this case, the ticket may only be redeemed at one of the\ngiven locations, and not (necessarily) on the current service. If one\nof the given locations is \"arrow-flight-reuse-connection://?\", the\nclient may redeem the ticket on the service where the ticket was\ngenerated (i.e., the same as above), in addition to the other\nlocations. (This URI was chosen to maximize compatibility, as 'scheme:'\nor 'scheme://' are not accepted by Java's java.net.URI.)\n\nIn other words, an application can use multiple locations to\nrepresent redundant and/or load balanced services."
            }
          },
          {
            "name": "expiration_time",
            "propertyName": "expirationTime",
            "jsonName": "expirationTime",
            "number": 3,
            "type": {
              "message": "google.protobuf.Timestamp"
            },
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 17495,
                "line": 506,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 17540,
                "line": 506,
                "column": 48
              },
              "leadingComments": "Expiration time of this stream. If present, clients may assume\nthey can retry DoGet requests. Otherwise, it is\napplication-defined whether DoGet requests may be retried."
            }
          },
          {
            "name": "app_metadata",
            "propertyName": "appMetadata",
            "jsonName": "appMetadata",
            "number": 4,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 17905,
                "line": 517,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 17927,
                "line": 517,
                "column": 25
              },
              "leadingComments": "Application-defined metadata.\n\nThere is no inherent or required relationship between this\nand the app_metadata fields in the FlightInfo or resulting\nFlightData messages. Since this metadata is application-defined,\na given application could define there to be a relationship,\nbut there is none required by the spec."
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "ticket",
            {
              "name": "ticket",
              "propertyName": "ticket",
              "jsonName": "ticket",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.Ticket"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 16232,
                  "line": 477,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 16249,
                  "line": 477,
                  "column": 20
                },
                "leadingComments": "Token used to retrieve this stream."
              }
            }
          ],
          [
            "location",
            {
              "name": "location",
              "propertyName": "location",
              "jsonName": "location",
              "number": 2,
              "type": {
                "message": "arrow.flight.protocol.Location"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 17264,
                  "line": 499,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 17294,
                  "line": 499,
                  "column": 33
                },
                "leadingComments": "A list of URIs where this ticket can be redeemed via DoGet().\n\nIf the list is empty, the expectation is that the ticket can only\nbe redeemed on the current service where the ticket was\ngenerated.\n\nIf the list is not empty, the expectation is that the ticket can be\nredeemed at any of the locations, and that the data returned will be\nequivalent. In this case, the ticket may only be redeemed at one of the\ngiven locations, and not (necessarily) on the current service. If one\nof the given locations is \"arrow-flight-reuse-connection://?\", the\nclient may redeem the ticket on the service where the ticket was\ngenerated (i.e., the same as above), in addition to the other\nlocations. (This URI was chosen to maximize compatibility, as 'scheme:'\nor 'scheme://' are not accepted by Java's java.net.URI.)\n\nIn other words, an application can use multiple locations to\nrepresent redundant and/or load balanced services."
              }
            }
          ],
          [
            "expiration_time",
            {
              "name": "expiration_time",
              "propertyName": "expirationTime",
              "jsonName": "expirationTime",
              "number": 3,
              "type": {
                "message": "google.protobuf.Timestamp"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 17495,
                  "line": 506,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 17540,
                  "line": 506,
                  "column": 48
                },
                "leadingComments": "Expiration time of this stream. If present, clients may assume\nthey can retry DoGet requests. Otherwise, it is\napplication-defined whether DoGet requests may be retried."
              }
            }
          ],
          [
            "app_metadata",
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 4,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 17905,
                  "line": 517,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 17927,
                  "line": 517,
                  "column": 25
                },
                "leadingComments": "Application-defined metadata.\n\nThere is no inherent or required relationship between this\nand the app_metadata fields in the FlightInfo or resulting\nFlightData messages. Since this metadata is application-defined,\na given application could define there to be a relationship,\nbut there is none required by the spec."
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "ticket",
            {
              "name": "ticket",
              "propertyName": "ticket",
              "jsonName": "ticket",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.Ticket"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 16232,
                  "line": 477,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 16249,
                  "line": 477,
                  "column": 20
                },
                "leadingComments": "Token used to retrieve this stream."
              }
            }
          ],
          [
            "location",
            {
              "name": "location",
              "propertyName": "location",
              "jsonName": "location",
              "number": 2,
              "type": {
                "message": "arrow.flight.protocol.Location"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 17264,
                  "line": 499,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 17294,
                  "line": 499,
                  "column": 33
                },
                "leadingComments": "A list of URIs where this ticket can be redeemed via DoGet().\n\nIf the list is empty, the expectation is that the ticket can only\nbe redeemed on the current service where the ticket was\ngenerated.\n\nIf the list is not empty, the expectation is that the ticket can be\nredeemed at any of the locations, and that the data returned will be\nequivalent. In this case, the ticket may only be redeemed at one of the\ngiven locations, and not (necessarily) on the current service. If one\nof the given locations is \"arrow-flight-reuse-connection://?\", the\nclient may redeem the ticket on the service where the ticket was\ngenerated (i.e., the same as above), in addition to the other\nlocations. (This URI was chosen to maximize compatibility, as 'scheme:'\nor 'scheme://' are not accepted by Java's java.net.URI.)\n\nIn other words, an application can use multiple locations to\nrepresent redundant and/or load balanced services."
              }
            }
          ],
          [
            "expirationTime",
            {
              "name": "expiration_time",
              "propertyName": "expirationTime",
              "jsonName": "expirationTime",
              "number": 3,
              "type": {
                "message": "google.protobuf.Timestamp"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 17495,
                  "line": 506,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 17540,
                  "line": 506,
                  "column": 48
                },
                "leadingComments": "Expiration time of this stream. If present, clients may assume\nthey can retry DoGet requests. Otherwise, it is\napplication-defined whether DoGet requests may be retried."
              }
            }
          ],
          [
            "appMetadata",
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 4,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 17905,
                  "line": 517,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 17927,
                  "line": 517,
                  "column": 25
                },
                "leadingComments": "Application-defined metadata.\n\nThere is no inherent or required relationship between this\nand the app_metadata fields in the FlightInfo or resulting\nFlightData messages. Since this metadata is application-defined,\na given application could define there to be a relationship,\nbut there is none required by the spec."
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "ticket",
              "propertyName": "ticket",
              "jsonName": "ticket",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.Ticket"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 16232,
                  "line": 477,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 16249,
                  "line": 477,
                  "column": 20
                },
                "leadingComments": "Token used to retrieve this stream."
              }
            }
          ],
          [
            2,
            {
              "name": "location",
              "propertyName": "location",
              "jsonName": "location",
              "number": 2,
              "type": {
                "message": "arrow.flight.protocol.Location"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 17264,
                  "line": 499,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 17294,
                  "line": 499,
                  "column": 33
                },
                "leadingComments": "A list of URIs where this ticket can be redeemed via DoGet().\n\nIf the list is empty, the expectation is that the ticket can only\nbe redeemed on the current service where the ticket was\ngenerated.\n\nIf the list is not empty, the expectation is that the ticket can be\nredeemed at any of the locations, and that the data returned will be\nequivalent. In this case, the ticket may only be redeemed at one of the\ngiven locations, and not (necessarily) on the current service. If one\nof the given locations is \"arrow-flight-reuse-connection://?\", the\nclient may redeem the ticket on the service where the ticket was\ngenerated (i.e., the same as above), in addition to the other\nlocations. (This URI was chosen to maximize compatibility, as 'scheme:'\nor 'scheme://' are not accepted by Java's java.net.URI.)\n\nIn other words, an application can use multiple locations to\nrepresent redundant and/or load balanced services."
              }
            }
          ],
          [
            3,
            {
              "name": "expiration_time",
              "propertyName": "expirationTime",
              "jsonName": "expirationTime",
              "number": 3,
              "type": {
                "message": "google.protobuf.Timestamp"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 17495,
                  "line": 506,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 17540,
                  "line": 506,
                  "column": 48
                },
                "leadingComments": "Expiration time of this stream. If present, clients may assume\nthey can retry DoGet requests. Otherwise, it is\napplication-defined whether DoGet requests may be retried."
              }
            }
          ],
          [
            4,
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 4,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 17905,
                  "line": 517,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 17927,
                  "line": 517,
                  "column": 25
                },
                "leadingComments": "Application-defined metadata.\n\nThere is no inherent or required relationship between this\nand the app_metadata fields in the FlightInfo or resulting\nFlightData messages. Since this metadata is application-defined,\na given application could define there to be a relationship,\nbut there is none required by the spec."
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 16152,
            "line": 472,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 17929,
            "line": 518,
            "column": 1
          },
          "leadingComments": "A particular stream or split associated with a flight."
        }
      }
    ],
    [
      "arrow.flight.protocol.RenewFlightEndpointRequest",
      {
        "fullName": "arrow.flight.protocol.RenewFlightEndpointRequest",
        "fields": [
          {
            "name": "endpoint",
            "propertyName": "endpoint",
            "jsonName": "endpoint",
            "number": 1,
            "type": {
              "message": "arrow.flight.protocol.FlightEndpoint"
            },
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 18079,
                "line": 526,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 18106,
                "line": 526,
                "column": 30
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "endpoint",
            {
              "name": "endpoint",
              "propertyName": "endpoint",
              "jsonName": "endpoint",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightEndpoint"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18079,
                  "line": 526,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18106,
                  "line": 526,
                  "column": 30
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "endpoint",
            {
              "name": "endpoint",
              "propertyName": "endpoint",
              "jsonName": "endpoint",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightEndpoint"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18079,
                  "line": 526,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18106,
                  "line": 526,
                  "column": 30
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "endpoint",
              "propertyName": "endpoint",
              "jsonName": "endpoint",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightEndpoint"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18079,
                  "line": 526,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18106,
                  "line": 526,
                  "column": 30
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 18040,
            "line": 525,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 18108,
            "line": 527,
            "column": 1
          },
          "leadingComments": "The request of the RenewFlightEndpoint action.\n\nThe request should be stored in Action.body."
        }
      }
    ],
    [
      "arrow.flight.protocol.FlightData",
      {
        "fullName": "arrow.flight.protocol.FlightData",
        "fields": [
          {
            "name": "flight_descriptor",
            "propertyName": "flightDescriptor",
            "jsonName": "flightDescriptor",
            "number": 1,
            "type": {
              "message": "arrow.flight.protocol.FlightDescriptor"
            },
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 18316,
                "line": 538,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 18354,
                "line": 538,
                "column": 41
              },
              "leadingComments": "The descriptor of the data. This is only relevant when a client is\nstarting a new DoPut stream."
            }
          },
          {
            "name": "data_header",
            "propertyName": "dataHeader",
            "jsonName": "dataHeader",
            "number": 2,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 18437,
                "line": 543,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 18458,
                "line": 543,
                "column": 24
              },
              "leadingComments": "Header for message data as described in Message.fbs::Message."
            }
          },
          {
            "name": "app_metadata",
            "propertyName": "appMetadata",
            "jsonName": "appMetadata",
            "number": 3,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 18509,
                "line": 548,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 18531,
                "line": 548,
                "column": 25
              },
              "leadingComments": "Application-defined metadata."
            }
          },
          {
            "name": "data_body",
            "propertyName": "dataBody",
            "jsonName": "dataBody",
            "number": 1000,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 18828,
                "line": 556,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 18850,
                "line": 556,
                "column": 25
              },
              "leadingComments": "The actual batch of Arrow data. Preferably handled with minimal-copies\ncoming last in the definition to help with sidecar patterns (it is\nexpected that some implementations will fetch this field off the wire\nwith specialized code to avoid extra memory copies)."
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "flight_descriptor",
            {
              "name": "flight_descriptor",
              "propertyName": "flightDescriptor",
              "jsonName": "flightDescriptor",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightDescriptor"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18316,
                  "line": 538,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18354,
                  "line": 538,
                  "column": 41
                },
                "leadingComments": "The descriptor of the data. This is only relevant when a client is\nstarting a new DoPut stream."
              }
            }
          ],
          [
            "data_header",
            {
              "name": "data_header",
              "propertyName": "dataHeader",
              "jsonName": "dataHeader",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18437,
                  "line": 543,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18458,
                  "line": 543,
                  "column": 24
                },
                "leadingComments": "Header for message data as described in Message.fbs::Message."
              }
            }
          ],
          [
            "app_metadata",
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 3,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18509,
                  "line": 548,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18531,
                  "line": 548,
                  "column": 25
                },
                "leadingComments": "Application-defined metadata."
              }
            }
          ],
          [
            "data_body",
            {
              "name": "data_body",
              "propertyName": "dataBody",
              "jsonName": "dataBody",
              "number": 1000,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18828,
                  "line": 556,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18850,
                  "line": 556,
                  "column": 25
                },
                "leadingComments": "The actual batch of Arrow data. Preferably handled with minimal-copies\ncoming last in the definition to help with sidecar patterns (it is\nexpected that some implementations will fetch this field off the wire\nwith specialized code to avoid extra memory copies)."
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "flightDescriptor",
            {
              "name": "flight_descriptor",
              "propertyName": "flightDescriptor",
              "jsonName": "flightDescriptor",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightDescriptor"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18316,
                  "line": 538,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18354,
                  "line": 538,
                  "column": 41
                },
                "leadingComments": "The descriptor of the data. This is only relevant when a client is\nstarting a new DoPut stream."
              }
            }
          ],
          [
            "dataHeader",
            {
              "name": "data_header",
              "propertyName": "dataHeader",
              "jsonName": "dataHeader",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18437,
                  "line": 543,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18458,
                  "line": 543,
                  "column": 24
                },
                "leadingComments": "Header for message data as described in Message.fbs::Message."
              }
            }
          ],
          [
            "appMetadata",
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 3,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18509,
                  "line": 548,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18531,
                  "line": 548,
                  "column": 25
                },
                "leadingComments": "Application-defined metadata."
              }
            }
          ],
          [
            "dataBody",
            {
              "name": "data_body",
              "propertyName": "dataBody",
              "jsonName": "dataBody",
              "number": 1000,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18828,
                  "line": 556,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18850,
                  "line": 556,
                  "column": 25
                },
                "leadingComments": "The actual batch of Arrow data. Preferably handled with minimal-copies\ncoming last in the definition to help with sidecar patterns (it is\nexpected that some implementations will fetch this field off the wire\nwith specialized code to avoid extra memory copies)."
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "flight_descriptor",
              "propertyName": "flightDescriptor",
              "jsonName": "flightDescriptor",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.FlightDescriptor"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18316,
                  "line": 538,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18354,
                  "line": 538,
                  "column": 41
                },
                "leadingComments": "The descriptor of the data. This is only relevant when a client is\nstarting a new DoPut stream."
              }
            }
          ],
          [
            2,
            {
              "name": "data_header",
              "propertyName": "dataHeader",
              "jsonName": "dataHeader",
              "number": 2,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18437,
                  "line": 543,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18458,
                  "line": 543,
                  "column": 24
                },
                "leadingComments": "Header for message data as described in Message.fbs::Message."
              }
            }
          ],
          [
            3,
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 3,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18509,
                  "line": 548,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18531,
                  "line": 548,
                  "column": 25
                },
                "leadingComments": "Application-defined metadata."
              }
            }
          ],
          [
            1000,
            {
              "name": "data_body",
              "propertyName": "dataBody",
              "jsonName": "dataBody",
              "number": 1000,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18828,
                  "line": 556,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18850,
                  "line": 556,
                  "column": 25
                },
                "leadingComments": "The actual batch of Arrow data. Preferably handled with minimal-copies\ncoming last in the definition to help with sidecar patterns (it is\nexpected that some implementations will fetch this field off the wire\nwith specialized code to avoid extra memory copies)."
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 18175,
            "line": 532,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 18852,
            "line": 557,
            "column": 1
          },
          "leadingComments": "A batch of Arrow data as part of a stream of batches."
        }
      }
    ],
    [
      "arrow.flight.protocol.PutResult",
      {
        "fullName": "arrow.flight.protocol.PutResult",
        "fields": [
          {
            "name": "app_metadata",
            "propertyName": "appMetadata",
            "jsonName": "appMetadata",
            "number": 1,
            "type": "bytes",
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 18952,
                "line": 563,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 18974,
                "line": 563,
                "column": 25
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "app_metadata",
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18952,
                  "line": 563,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18974,
                  "line": 563,
                  "column": 25
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "appMetadata",
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18952,
                  "line": 563,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18974,
                  "line": 563,
                  "column": 25
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "app_metadata",
              "propertyName": "appMetadata",
              "jsonName": "appMetadata",
              "number": 1,
              "type": "bytes",
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 18952,
                  "line": 563,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 18974,
                  "line": 563,
                  "column": 25
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 18930,
            "line": 562,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 18976,
            "line": 564,
            "column": 1
          },
          "leadingComments": "The response message associated with the submission of a DoPut."
        }
      }
    ],
    [
      "arrow.flight.protocol.SessionOptionValue",
      {
        "fullName": "arrow.flight.protocol.SessionOptionValue",
        "fields": [
          {
            "name": "string_value",
            "propertyName": "stringValue",
            "jsonName": "stringValue",
            "number": 1,
            "type": "string",
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "oneof": "option_value",
            "oneofPropertyName": "optionValue",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 19333,
                "line": 578,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 19356,
                "line": 578,
                "column": 28
              }
            }
          },
          {
            "name": "bool_value",
            "propertyName": "boolValue",
            "jsonName": "boolValue",
            "number": 2,
            "type": "bool",
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "oneof": "option_value",
            "oneofPropertyName": "optionValue",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 19362,
                "line": 579,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 19381,
                "line": 579,
                "column": 24
              }
            }
          },
          {
            "name": "int64_value",
            "propertyName": "int64Value",
            "jsonName": "int64Value",
            "number": 3,
            "type": "sfixed64",
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "oneof": "option_value",
            "oneofPropertyName": "optionValue",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 19387,
                "line": 580,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 19411,
                "line": 580,
                "column": 29
              }
            }
          },
          {
            "name": "double_value",
            "propertyName": "doubleValue",
            "jsonName": "doubleValue",
            "number": 4,
            "type": "double",
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "oneof": "option_value",
            "oneofPropertyName": "optionValue",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 19417,
                "line": 581,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 19440,
                "line": 581,
                "column": 28
              }
            }
          },
          {
            "name": "string_list_value",
            "propertyName": "stringListValue",
            "jsonName": "stringListValue",
            "number": 5,
            "type": {
              "message": "arrow.flight.protocol.SessionOptionValue.StringListValue"
            },
            "label": "optional",
            "presence": "explicit",
            "packed": false,
            "utf8Validation": "verify",
            "oneof": "option_value",
            "oneofPropertyName": "optionValue",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 19446,
                "line": 582,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 19483,
                "line": 582,
                "column": 42
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "string_value",
            {
              "name": "string_value",
              "propertyName": "stringValue",
              "jsonName": "stringValue",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19333,
                  "line": 578,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19356,
                  "line": 578,
                  "column": 28
                }
              }
            }
          ],
          [
            "bool_value",
            {
              "name": "bool_value",
              "propertyName": "boolValue",
              "jsonName": "boolValue",
              "number": 2,
              "type": "bool",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19362,
                  "line": 579,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19381,
                  "line": 579,
                  "column": 24
                }
              }
            }
          ],
          [
            "int64_value",
            {
              "name": "int64_value",
              "propertyName": "int64Value",
              "jsonName": "int64Value",
              "number": 3,
              "type": "sfixed64",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19387,
                  "line": 580,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19411,
                  "line": 580,
                  "column": 29
                }
              }
            }
          ],
          [
            "double_value",
            {
              "name": "double_value",
              "propertyName": "doubleValue",
              "jsonName": "doubleValue",
              "number": 4,
              "type": "double",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19417,
                  "line": 581,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19440,
                  "line": 581,
                  "column": 28
                }
              }
            }
          ],
          [
            "string_list_value",
            {
              "name": "string_list_value",
              "propertyName": "stringListValue",
              "jsonName": "stringListValue",
              "number": 5,
              "type": {
                "message": "arrow.flight.protocol.SessionOptionValue.StringListValue"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19446,
                  "line": 582,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19483,
                  "line": 582,
                  "column": 42
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "stringValue",
            {
              "name": "string_value",
              "propertyName": "stringValue",
              "jsonName": "stringValue",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19333,
                  "line": 578,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19356,
                  "line": 578,
                  "column": 28
                }
              }
            }
          ],
          [
            "boolValue",
            {
              "name": "bool_value",
              "propertyName": "boolValue",
              "jsonName": "boolValue",
              "number": 2,
              "type": "bool",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19362,
                  "line": 579,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19381,
                  "line": 579,
                  "column": 24
                }
              }
            }
          ],
          [
            "int64Value",
            {
              "name": "int64_value",
              "propertyName": "int64Value",
              "jsonName": "int64Value",
              "number": 3,
              "type": "sfixed64",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19387,
                  "line": 580,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19411,
                  "line": 580,
                  "column": 29
                }
              }
            }
          ],
          [
            "doubleValue",
            {
              "name": "double_value",
              "propertyName": "doubleValue",
              "jsonName": "doubleValue",
              "number": 4,
              "type": "double",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19417,
                  "line": 581,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19440,
                  "line": 581,
                  "column": 28
                }
              }
            }
          ],
          [
            "stringListValue",
            {
              "name": "string_list_value",
              "propertyName": "stringListValue",
              "jsonName": "stringListValue",
              "number": 5,
              "type": {
                "message": "arrow.flight.protocol.SessionOptionValue.StringListValue"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19446,
                  "line": 582,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19483,
                  "line": 582,
                  "column": 42
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "string_value",
              "propertyName": "stringValue",
              "jsonName": "stringValue",
              "number": 1,
              "type": "string",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19333,
                  "line": 578,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19356,
                  "line": 578,
                  "column": 28
                }
              }
            }
          ],
          [
            2,
            {
              "name": "bool_value",
              "propertyName": "boolValue",
              "jsonName": "boolValue",
              "number": 2,
              "type": "bool",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19362,
                  "line": 579,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19381,
                  "line": 579,
                  "column": 24
                }
              }
            }
          ],
          [
            3,
            {
              "name": "int64_value",
              "propertyName": "int64Value",
              "jsonName": "int64Value",
              "number": 3,
              "type": "sfixed64",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19387,
                  "line": 580,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19411,
                  "line": 580,
                  "column": 29
                }
              }
            }
          ],
          [
            4,
            {
              "name": "double_value",
              "propertyName": "doubleValue",
              "jsonName": "doubleValue",
              "number": 4,
              "type": "double",
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19417,
                  "line": 581,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19440,
                  "line": 581,
                  "column": 28
                }
              }
            }
          ],
          [
            5,
            {
              "name": "string_list_value",
              "propertyName": "stringListValue",
              "jsonName": "stringListValue",
              "number": 5,
              "type": {
                "message": "arrow.flight.protocol.SessionOptionValue.StringListValue"
              },
              "label": "optional",
              "presence": "explicit",
              "packed": false,
              "utf8Validation": "verify",
              "oneof": "option_value",
              "oneofPropertyName": "optionValue",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19446,
                  "line": 582,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19483,
                  "line": 582,
                  "column": 42
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([
          [
            "option_value",
            [
              {
                "name": "string_value",
                "propertyName": "stringValue",
                "jsonName": "stringValue",
                "number": 1,
                "type": "string",
                "label": "optional",
                "presence": "explicit",
                "packed": false,
                "utf8Validation": "verify",
                "oneof": "option_value",
                "oneofPropertyName": "optionValue",
                "options": [],
                "span": {
                  "start": {
                    "source": "Flight.proto",
                    "offset": 19333,
                    "line": 578,
                    "column": 5
                  },
                  "end": {
                    "source": "Flight.proto",
                    "offset": 19356,
                    "line": 578,
                    "column": 28
                  }
                }
              },
              {
                "name": "bool_value",
                "propertyName": "boolValue",
                "jsonName": "boolValue",
                "number": 2,
                "type": "bool",
                "label": "optional",
                "presence": "explicit",
                "packed": false,
                "utf8Validation": "verify",
                "oneof": "option_value",
                "oneofPropertyName": "optionValue",
                "options": [],
                "span": {
                  "start": {
                    "source": "Flight.proto",
                    "offset": 19362,
                    "line": 579,
                    "column": 5
                  },
                  "end": {
                    "source": "Flight.proto",
                    "offset": 19381,
                    "line": 579,
                    "column": 24
                  }
                }
              },
              {
                "name": "int64_value",
                "propertyName": "int64Value",
                "jsonName": "int64Value",
                "number": 3,
                "type": "sfixed64",
                "label": "optional",
                "presence": "explicit",
                "packed": false,
                "utf8Validation": "verify",
                "oneof": "option_value",
                "oneofPropertyName": "optionValue",
                "options": [],
                "span": {
                  "start": {
                    "source": "Flight.proto",
                    "offset": 19387,
                    "line": 580,
                    "column": 5
                  },
                  "end": {
                    "source": "Flight.proto",
                    "offset": 19411,
                    "line": 580,
                    "column": 29
                  }
                }
              },
              {
                "name": "double_value",
                "propertyName": "doubleValue",
                "jsonName": "doubleValue",
                "number": 4,
                "type": "double",
                "label": "optional",
                "presence": "explicit",
                "packed": false,
                "utf8Validation": "verify",
                "oneof": "option_value",
                "oneofPropertyName": "optionValue",
                "options": [],
                "span": {
                  "start": {
                    "source": "Flight.proto",
                    "offset": 19417,
                    "line": 581,
                    "column": 5
                  },
                  "end": {
                    "source": "Flight.proto",
                    "offset": 19440,
                    "line": 581,
                    "column": 28
                  }
                }
              },
              {
                "name": "string_list_value",
                "propertyName": "stringListValue",
                "jsonName": "stringListValue",
                "number": 5,
                "type": {
                  "message": "arrow.flight.protocol.SessionOptionValue.StringListValue"
                },
                "label": "optional",
                "presence": "explicit",
                "packed": false,
                "utf8Validation": "verify",
                "oneof": "option_value",
                "oneofPropertyName": "optionValue",
                "messageEncoding": "length-delimited",
                "options": [],
                "span": {
                  "start": {
                    "source": "Flight.proto",
                    "offset": 19446,
                    "line": 582,
                    "column": 5
                  },
                  "end": {
                    "source": "Flight.proto",
                    "offset": 19483,
                    "line": 582,
                    "column": 42
                  }
                }
              }
            ]
          ]
        ]),
        "oneofOptions": new Map([
          [
            "option_value",
            []
          ]
        ]),
        "oneofSpans": new Map([
          [
            "option_value",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 19308,
                "line": 577,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 19487,
                "line": 583,
                "column": 3
              }
            }
          ]
        ]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 19212,
            "line": 572,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 19489,
            "line": 584,
            "column": 1
          },
          "leadingComments": "EXPERIMENTAL: Union of possible value types for a Session Option to be set to.\n\nBy convention, an attempt to set a valueless SessionOptionValue should\nattempt to unset or clear the named option value on the server."
        }
      }
    ],
    [
      "arrow.flight.protocol.SessionOptionValue.StringListValue",
      {
        "fullName": "arrow.flight.protocol.SessionOptionValue.StringListValue",
        "fields": [
          {
            "name": "values",
            "propertyName": "values",
            "jsonName": "values",
            "number": 1,
            "type": "string",
            "label": "repeated",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 19273,
                "line": 574,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 19299,
                "line": 574,
                "column": 31
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "values",
            {
              "name": "values",
              "propertyName": "values",
              "jsonName": "values",
              "number": 1,
              "type": "string",
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19273,
                  "line": 574,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19299,
                  "line": 574,
                  "column": 31
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "values",
            {
              "name": "values",
              "propertyName": "values",
              "jsonName": "values",
              "number": 1,
              "type": "string",
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19273,
                  "line": 574,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19299,
                  "line": 574,
                  "column": 31
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "values",
              "propertyName": "values",
              "jsonName": "values",
              "number": 1,
              "type": "string",
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 19273,
                  "line": 574,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 19299,
                  "line": 574,
                  "column": 31
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 19243,
            "line": 573,
            "column": 3
          },
          "end": {
            "source": "Flight.proto",
            "offset": 19303,
            "line": 575,
            "column": 3
          }
        }
      }
    ],
    [
      "arrow.flight.protocol.SetSessionOptionsRequest",
      {
        "fullName": "arrow.flight.protocol.SetSessionOptionsRequest",
        "fields": [
          {
            "name": "session_options",
            "propertyName": "sessionOptions",
            "jsonName": "sessionOptions",
            "number": 1,
            "type": {
              "message": "arrow.flight.protocol.SessionOptionValue"
            },
            "label": "repeated",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "mapKeyType": "string",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 20295,
                "line": 601,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 20346,
                "line": 601,
                "column": 54
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "session_options",
            {
              "name": "session_options",
              "propertyName": "sessionOptions",
              "jsonName": "sessionOptions",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.SessionOptionValue"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "mapKeyType": "string",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 20295,
                  "line": 601,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 20346,
                  "line": 601,
                  "column": 54
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "sessionOptions",
            {
              "name": "session_options",
              "propertyName": "sessionOptions",
              "jsonName": "sessionOptions",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.SessionOptionValue"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "mapKeyType": "string",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 20295,
                  "line": 601,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 20346,
                  "line": 601,
                  "column": 54
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "session_options",
              "propertyName": "sessionOptions",
              "jsonName": "sessionOptions",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.SessionOptionValue"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "mapKeyType": "string",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 20295,
                  "line": 601,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 20346,
                  "line": 601,
                  "column": 54
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 20258,
            "line": 600,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 20348,
            "line": 602,
            "column": 1
          },
          "leadingComments": "EXPERIMENTAL: A request to set session options for an existing or new (implicit)\nserver session.\n\nSessions are persisted and referenced via a transport-level state management, typically\nRFC 6265 HTTP cookies when using an HTTP transport.  The suggested cookie name or state\ncontext key is 'arrow_flight_session_id', although implementations may freely choose their\nown name.\n\nSession creation (if one does not already exist) is implied by this RPC request, however\nserver implementations may choose to initiate a session that also contains client-provided\nsession options at any other time, e.g. on authentication, or when any other call is made\nand the server wishes to use a session to persist any state (or lack thereof)."
        }
      }
    ],
    [
      "arrow.flight.protocol.SetSessionOptionsResult",
      {
        "fullName": "arrow.flight.protocol.SetSessionOptionsResult",
        "fields": [
          {
            "name": "errors",
            "propertyName": "errors",
            "jsonName": "errors",
            "number": 1,
            "type": {
              "message": "arrow.flight.protocol.SetSessionOptionsResult.Error"
            },
            "label": "repeated",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "mapKeyType": "string",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 21207,
                "line": 628,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 21236,
                "line": 628,
                "column": 32
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "errors",
            {
              "name": "errors",
              "propertyName": "errors",
              "jsonName": "errors",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.SetSessionOptionsResult.Error"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "mapKeyType": "string",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 21207,
                  "line": 628,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 21236,
                  "line": 628,
                  "column": 32
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "errors",
            {
              "name": "errors",
              "propertyName": "errors",
              "jsonName": "errors",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.SetSessionOptionsResult.Error"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "mapKeyType": "string",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 21207,
                  "line": 628,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 21236,
                  "line": 628,
                  "column": 32
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "errors",
              "propertyName": "errors",
              "jsonName": "errors",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.SetSessionOptionsResult.Error"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "mapKeyType": "string",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 21207,
                  "line": 628,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 21236,
                  "line": 628,
                  "column": 32
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 20699,
            "line": 611,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 21238,
            "line": 629,
            "column": 1
          },
          "leadingComments": "EXPERIMENTAL: The results (individually) of setting a set of session options.\n\nOption names should only be present in the response if they were not successfully\nset on the server; that is, a response without an Error for a name provided in the\nSetSessionOptionsRequest implies that the named option value was set successfully."
        }
      }
    ],
    [
      "arrow.flight.protocol.SetSessionOptionsResult.Error",
      {
        "fullName": "arrow.flight.protocol.SetSessionOptionsResult.Error",
        "fields": [
          {
            "name": "value",
            "propertyName": "value",
            "jsonName": "value",
            "number": 1,
            "type": {
              "enum": "arrow.flight.protocol.SetSessionOptionsResult.ErrorValue"
            },
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 21178,
                "line": 625,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 21198,
                "line": 625,
                "column": 25
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "value",
            {
              "name": "value",
              "propertyName": "value",
              "jsonName": "value",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.SetSessionOptionsResult.ErrorValue"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 21178,
                  "line": 625,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 21198,
                  "line": 625,
                  "column": 25
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "value",
            {
              "name": "value",
              "propertyName": "value",
              "jsonName": "value",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.SetSessionOptionsResult.ErrorValue"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 21178,
                  "line": 625,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 21198,
                  "line": 625,
                  "column": 25
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "value",
              "propertyName": "value",
              "jsonName": "value",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.SetSessionOptionsResult.ErrorValue"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 21178,
                  "line": 625,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 21198,
                  "line": 625,
                  "column": 25
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 21158,
            "line": 624,
            "column": 3
          },
          "end": {
            "source": "Flight.proto",
            "offset": 21202,
            "line": 626,
            "column": 3
          }
        }
      }
    ],
    [
      "arrow.flight.protocol.GetSessionOptionsRequest",
      {
        "fullName": "arrow.flight.protocol.GetSessionOptionsRequest",
        "fields": [],
        "fieldsByName": new Map([]),
        "fieldsByPropertyName": new Map([]),
        "fieldsByNumber": new Map([]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 21607,
            "line": 639,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 21642,
            "line": 640,
            "column": 1
          },
          "leadingComments": "EXPERIMENTAL: A request to access the session options for the current server session.\n\nThe existing session is referenced via a cookie header or similar (see\nSetSessionOptionsRequest above); it is an error to make this request with a missing,\ninvalid, or expired session cookie header or other implementation-defined session\nreference token."
        }
      }
    ],
    [
      "arrow.flight.protocol.GetSessionOptionsResult",
      {
        "fullName": "arrow.flight.protocol.GetSessionOptionsResult",
        "fields": [
          {
            "name": "session_options",
            "propertyName": "sessionOptions",
            "jsonName": "sessionOptions",
            "number": 1,
            "type": {
              "message": "arrow.flight.protocol.SessionOptionValue"
            },
            "label": "repeated",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "mapKeyType": "string",
            "messageEncoding": "length-delimited",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 21765,
                "line": 646,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 21816,
                "line": 646,
                "column": 56
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "session_options",
            {
              "name": "session_options",
              "propertyName": "sessionOptions",
              "jsonName": "sessionOptions",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.SessionOptionValue"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "mapKeyType": "string",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 21765,
                  "line": 646,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 21816,
                  "line": 646,
                  "column": 56
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "sessionOptions",
            {
              "name": "session_options",
              "propertyName": "sessionOptions",
              "jsonName": "sessionOptions",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.SessionOptionValue"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "mapKeyType": "string",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 21765,
                  "line": 646,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 21816,
                  "line": 646,
                  "column": 56
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "session_options",
              "propertyName": "sessionOptions",
              "jsonName": "sessionOptions",
              "number": 1,
              "type": {
                "message": "arrow.flight.protocol.SessionOptionValue"
              },
              "label": "repeated",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "mapKeyType": "string",
              "messageEncoding": "length-delimited",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 21765,
                  "line": 646,
                  "column": 5
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 21816,
                  "line": 646,
                  "column": 56
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 21727,
            "line": 645,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 21818,
            "line": 647,
            "column": 1
          },
          "leadingComments": "EXPERIMENTAL: The result containing the current server session options."
        }
      }
    ],
    [
      "arrow.flight.protocol.CloseSessionRequest",
      {
        "fullName": "arrow.flight.protocol.CloseSessionRequest",
        "fields": [],
        "fieldsByName": new Map([]),
        "fieldsByPropertyName": new Map([]),
        "fieldsByNumber": new Map([]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 21941,
            "line": 654,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 21971,
            "line": 655,
            "column": 1
          },
          "leadingComments": "Request message for the \"Close Session\" action.\n\nThe existing session is referenced via a cookie header."
        }
      }
    ],
    [
      "arrow.flight.protocol.CloseSessionResult",
      {
        "fullName": "arrow.flight.protocol.CloseSessionResult",
        "fields": [
          {
            "name": "status",
            "propertyName": "status",
            "jsonName": "status",
            "number": 1,
            "type": {
              "enum": "arrow.flight.protocol.CloseSessionResult.Status"
            },
            "label": "optional",
            "presence": "implicit",
            "packed": false,
            "utf8Validation": "verify",
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 22716,
                "line": 677,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 22733,
                "line": 677,
                "column": 20
              }
            }
          }
        ],
        "fieldsByName": new Map([
          [
            "status",
            {
              "name": "status",
              "propertyName": "status",
              "jsonName": "status",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.CloseSessionResult.Status"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 22716,
                  "line": 677,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 22733,
                  "line": 677,
                  "column": 20
                }
              }
            }
          ]
        ]),
        "fieldsByPropertyName": new Map([
          [
            "status",
            {
              "name": "status",
              "propertyName": "status",
              "jsonName": "status",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.CloseSessionResult.Status"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 22716,
                  "line": 677,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 22733,
                  "line": 677,
                  "column": 20
                }
              }
            }
          ]
        ]),
        "fieldsByNumber": new Map([
          [
            1,
            {
              "name": "status",
              "propertyName": "status",
              "jsonName": "status",
              "number": 1,
              "type": {
                "enum": "arrow.flight.protocol.CloseSessionResult.Status"
              },
              "label": "optional",
              "presence": "implicit",
              "packed": false,
              "utf8Validation": "verify",
              "options": [],
              "span": {
                "start": {
                  "source": "Flight.proto",
                  "offset": 22716,
                  "line": 677,
                  "column": 3
                },
                "end": {
                  "source": "Flight.proto",
                  "offset": 22733,
                  "line": 677,
                  "column": 20
                }
              }
            }
          ]
        ]),
        "oneofs": new Map([]),
        "oneofOptions": new Map([]),
        "oneofSpans": new Map([]),
        "extensionRanges": [],
        "syntax": "proto3",
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 22017,
            "line": 660,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 22735,
            "line": 678,
            "column": 1
          },
          "leadingComments": "The result of closing a session."
        }
      }
    ]
  ]),
  "enums": new Map([
    [
      "arrow.flight.protocol.FlightDescriptor.DescriptorType",
      {
        "fullName": "arrow.flight.protocol.FlightDescriptor.DescriptorType",
        "values": new Map([
          [
            "UNKNOWN",
            0
          ],
          [
            "PATH",
            1
          ],
          [
            "CMD",
            2
          ]
        ]),
        "options": [],
        "valueOptions": new Map([
          [
            "UNKNOWN",
            []
          ],
          [
            "PATH",
            []
          ],
          [
            "CMD",
            []
          ]
        ]),
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 8320,
            "line": 238,
            "column": 3
          },
          "end": {
            "source": "Flight.proto",
            "offset": 8709,
            "line": 254,
            "column": 3
          },
          "leadingComments": "Describes what type of descriptor is defined."
        },
        "valueSpans": new Map([
          [
            "UNKNOWN",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 8382,
                "line": 241,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 8393,
                "line": 241,
                "column": 16
              },
              "leadingComments": "Protobuf pattern, not used."
            }
          ],
          [
            "PATH",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 8620,
                "line": 248,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 8628,
                "line": 248,
                "column": 13
              },
              "leadingComments": "A named path that identifies a dataset. A path is composed of a string\nor list of strings describing a particular dataset. This is conceptually\n similar to a path inside a filesystem."
            }
          ],
          [
            "CMD",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 8698,
                "line": 253,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 8705,
                "line": 253,
                "column": 12
              },
              "leadingComments": "An opaque command to generate a dataset."
            }
          ]
        ]),
        "namesByNumber": new Map([
          [
            0,
            [
              "UNKNOWN"
            ]
          ],
          [
            1,
            [
              "PATH"
            ]
          ],
          [
            2,
            [
              "CMD"
            ]
          ]
        ]),
        "jsonNameByNumber": new Map([
          [
            0,
            "UNKNOWN"
          ],
          [
            1,
            "PATH"
          ],
          [
            2,
            "CMD"
          ]
        ]),
        "numberByJsonName": new Map([
          [
            "UNKNOWN",
            0
          ],
          [
            "PATH",
            1
          ],
          [
            "CMD",
            2
          ]
        ]),
        "allowAlias": false,
        "open": true
      }
    ],
    [
      "arrow.flight.protocol.CancelStatus",
      {
        "fullName": "arrow.flight.protocol.CancelStatus",
        "values": new Map([
          [
            "CANCEL_STATUS_UNSPECIFIED",
            0
          ],
          [
            "CANCEL_STATUS_CANCELLED",
            1
          ],
          [
            "CANCEL_STATUS_CANCELLING",
            2
          ],
          [
            "CANCEL_STATUS_NOT_CANCELLABLE",
            3
          ]
        ]),
        "options": [],
        "valueOptions": new Map([
          [
            "CANCEL_STATUS_UNSPECIFIED",
            []
          ],
          [
            "CANCEL_STATUS_CANCELLED",
            []
          ],
          [
            "CANCEL_STATUS_CANCELLING",
            []
          ],
          [
            "CANCEL_STATUS_NOT_CANCELLABLE",
            []
          ]
        ]),
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 12669,
            "line": 392,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 13329,
            "line": 406,
            "column": 1
          },
          "leadingComments": "The result of a cancel operation.\n\nThis is used by CancelFlightInfoResult.status."
        },
        "valueSpans": new Map([
          [
            "CANCEL_STATUS_UNSPECIFIED",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 12873,
                "line": 396,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 12902,
                "line": 396,
                "column": 32
              },
              "leadingComments": "The cancellation status is unknown. Servers should avoid using\nthis value (send a NOT_FOUND error if the requested query is\nnot known). Clients can retry the request."
            }
          ],
          [
            "CANCEL_STATUS_CANCELLED",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 13039,
                "line": 399,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 13066,
                "line": 399,
                "column": 30
              },
              "leadingComments": "The cancellation request is complete. Subsequent requests with\nthe same payload may return CANCELLED or a NOT_FOUND error."
            }
          ],
          [
            "CANCEL_STATUS_CANCELLING",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 13168,
                "line": 402,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 13196,
                "line": 402,
                "column": 31
              },
              "leadingComments": "The cancellation request is in progress. The client may retry\nthe cancellation request."
            }
          ],
          [
            "CANCEL_STATUS_NOT_CANCELLABLE",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 13294,
                "line": 405,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 13327,
                "line": 405,
                "column": 36
              },
              "leadingComments": "The query is not cancellable. The client should not retry the\ncancellation request."
            }
          ]
        ]),
        "namesByNumber": new Map([
          [
            0,
            [
              "CANCEL_STATUS_UNSPECIFIED"
            ]
          ],
          [
            1,
            [
              "CANCEL_STATUS_CANCELLED"
            ]
          ],
          [
            2,
            [
              "CANCEL_STATUS_CANCELLING"
            ]
          ],
          [
            3,
            [
              "CANCEL_STATUS_NOT_CANCELLABLE"
            ]
          ]
        ]),
        "jsonNameByNumber": new Map([
          [
            0,
            "CANCEL_STATUS_UNSPECIFIED"
          ],
          [
            1,
            "CANCEL_STATUS_CANCELLED"
          ],
          [
            2,
            "CANCEL_STATUS_CANCELLING"
          ],
          [
            3,
            "CANCEL_STATUS_NOT_CANCELLABLE"
          ]
        ]),
        "numberByJsonName": new Map([
          [
            "CANCEL_STATUS_UNSPECIFIED",
            0
          ],
          [
            "CANCEL_STATUS_CANCELLED",
            1
          ],
          [
            "CANCEL_STATUS_CANCELLING",
            2
          ],
          [
            "CANCEL_STATUS_NOT_CANCELLABLE",
            3
          ]
        ]),
        "allowAlias": false,
        "open": true
      }
    ],
    [
      "arrow.flight.protocol.SetSessionOptionsResult.ErrorValue",
      {
        "fullName": "arrow.flight.protocol.SetSessionOptionsResult.ErrorValue",
        "values": new Map([
          [
            "UNSPECIFIED",
            0
          ],
          [
            "INVALID_NAME",
            1
          ],
          [
            "INVALID_VALUE",
            2
          ],
          [
            "ERROR",
            3
          ]
        ]),
        "options": [],
        "valueOptions": new Map([
          [
            "UNSPECIFIED",
            []
          ],
          [
            "INVALID_NAME",
            []
          ],
          [
            "INVALID_VALUE",
            []
          ],
          [
            "ERROR",
            []
          ]
        ]),
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 20735,
            "line": 612,
            "column": 3
          },
          "end": {
            "source": "Flight.proto",
            "offset": 21153,
            "line": 622,
            "column": 3
          }
        },
        "valueSpans": new Map([
          [
            "UNSPECIFIED",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 20932,
                "line": 615,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 20947,
                "line": 615,
                "column": 20
              },
              "leadingComments": "Protobuf deserialization fallback value: The status is unknown or unrecognized.\nServers should avoid using this value. The request may be retried by the client."
            }
          ],
          [
            "INVALID_NAME",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 21002,
                "line": 617,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 21018,
                "line": 617,
                "column": 21
              },
              "leadingComments": "The given session option name is invalid."
            }
          ],
          [
            "INVALID_VALUE",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 21076,
                "line": 619,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 21093,
                "line": 619,
                "column": 22
              },
              "leadingComments": "The session option value or type is invalid."
            }
          ],
          [
            "ERROR",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 21140,
                "line": 621,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 21149,
                "line": 621,
                "column": 14
              },
              "leadingComments": "The session option cannot be set."
            }
          ]
        ]),
        "namesByNumber": new Map([
          [
            0,
            [
              "UNSPECIFIED"
            ]
          ],
          [
            1,
            [
              "INVALID_NAME"
            ]
          ],
          [
            2,
            [
              "INVALID_VALUE"
            ]
          ],
          [
            3,
            [
              "ERROR"
            ]
          ]
        ]),
        "jsonNameByNumber": new Map([
          [
            0,
            "UNSPECIFIED"
          ],
          [
            1,
            "INVALID_NAME"
          ],
          [
            2,
            "INVALID_VALUE"
          ],
          [
            3,
            "ERROR"
          ]
        ]),
        "numberByJsonName": new Map([
          [
            "UNSPECIFIED",
            0
          ],
          [
            "INVALID_NAME",
            1
          ],
          [
            "INVALID_VALUE",
            2
          ],
          [
            "ERROR",
            3
          ]
        ]),
        "allowAlias": false,
        "open": true
      }
    ],
    [
      "arrow.flight.protocol.CloseSessionResult.Status",
      {
        "fullName": "arrow.flight.protocol.CloseSessionResult.Status",
        "values": new Map([
          [
            "UNSPECIFIED",
            0
          ],
          [
            "CLOSED",
            1
          ],
          [
            "CLOSING",
            2
          ],
          [
            "NOT_CLOSEABLE",
            3
          ]
        ]),
        "options": [],
        "valueOptions": new Map([
          [
            "UNSPECIFIED",
            []
          ],
          [
            "CLOSED",
            []
          ],
          [
            "CLOSING",
            []
          ],
          [
            "NOT_CLOSEABLE",
            []
          ]
        ]),
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 22048,
            "line": 661,
            "column": 3
          },
          "end": {
            "source": "Flight.proto",
            "offset": 22711,
            "line": 675,
            "column": 3
          }
        },
        "valueSpans": new Map([
          [
            "UNSPECIFIED",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 22327,
                "line": 665,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 22342,
                "line": 665,
                "column": 20
              },
              "leadingComments": "Protobuf deserialization fallback value: The session close status is unknown or\nnot recognized. Servers should avoid using this value (send a NOT_FOUND error if\nthe requested session is not known or expired). Clients can retry the request."
            }
          ],
          [
            "CLOSED",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 22470,
                "line": 668,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 22480,
                "line": 668,
                "column": 15
              },
              "leadingComments": "The session close request is complete. Subsequent requests with\nthe same session produce a NOT_FOUND error."
            }
          ],
          [
            "CLOSING",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 22582,
                "line": 671,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 22593,
                "line": 671,
                "column": 16
              },
              "leadingComments": "The session close request is in progress. The client may retry\nthe close request."
            }
          ],
          [
            "NOT_CLOSEABLE",
            {
              "start": {
                "source": "Flight.proto",
                "offset": 22690,
                "line": 674,
                "column": 5
              },
              "end": {
                "source": "Flight.proto",
                "offset": 22707,
                "line": 674,
                "column": 22
              },
              "leadingComments": "The session is not closeable. The client should not retry the\nclose request."
            }
          ]
        ]),
        "namesByNumber": new Map([
          [
            0,
            [
              "UNSPECIFIED"
            ]
          ],
          [
            1,
            [
              "CLOSED"
            ]
          ],
          [
            2,
            [
              "CLOSING"
            ]
          ],
          [
            3,
            [
              "NOT_CLOSEABLE"
            ]
          ]
        ]),
        "jsonNameByNumber": new Map([
          [
            0,
            "UNSPECIFIED"
          ],
          [
            1,
            "CLOSED"
          ],
          [
            2,
            "CLOSING"
          ],
          [
            3,
            "NOT_CLOSEABLE"
          ]
        ]),
        "numberByJsonName": new Map([
          [
            "UNSPECIFIED",
            0
          ],
          [
            "CLOSED",
            1
          ],
          [
            "CLOSING",
            2
          ],
          [
            "NOT_CLOSEABLE",
            3
          ]
        ]),
        "allowAlias": false,
        "open": true
      }
    ]
  ]),
  "services": new Map([
    [
      "arrow.flight.protocol.FlightService",
      {
        "fullName": "arrow.flight.protocol.FlightService",
        "methods": [
          {
            "name": "Handshake",
            "inputType": "arrow.flight.protocol.HandshakeRequest",
            "outputType": "arrow.flight.protocol.HandshakeResponse",
            "clientStreaming": true,
            "serverStreaming": true,
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 1688,
                "line": 42,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 1763,
                "line": 42,
                "column": 78
              },
              "leadingComments": "Handshake between client and server. Depending on the server, the\nhandshake may be required to determine the token that should be used for\nfuture operations. Both request and response are streams to allow multiple\nround-trips depending on auth mechanism."
            }
          },
          {
            "name": "ListFlights",
            "inputType": "arrow.flight.protocol.Criteria",
            "outputType": "arrow.flight.protocol.FlightInfo",
            "clientStreaming": false,
            "serverStreaming": true,
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 2222,
                "line": 52,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 2277,
                "line": 52,
                "column": 58
              },
              "leadingComments": "Get a list of available streams given a particular criteria. Most flight\nservices will expose one or more streams that are readily available for\nretrieval. This api allows listing the streams available for\nconsumption. A user can also provide a criteria. The criteria can limit\nthe subset of streams that can be listed via this interface. Each flight\nservice allows its own definition of how to consume criteria."
            }
          },
          {
            "name": "GetFlightInfo",
            "inputType": "arrow.flight.protocol.FlightDescriptor",
            "outputType": "arrow.flight.protocol.FlightInfo",
            "clientStreaming": false,
            "serverStreaming": false,
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 2996,
                "line": 66,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 3054,
                "line": 66,
                "column": 61
              },
              "leadingComments": "For a given FlightDescriptor, get information about how the flight can be\nconsumed. This is a useful interface if the consumer of the interface\nalready can identify the specific flight to consume. This interface can\nalso allow a consumer to generate a flight stream through a specified\ndescriptor. For example, a flight descriptor might be something that\nincludes a SQL statement or a Pickled Python operation that will be\nexecuted. In those cases, the descriptor will not be previously available\nwithin the list of available streams provided by ListFlights but will be\navailable for consumption for the duration defined by the specific flight\nservice."
            }
          },
          {
            "name": "PollFlightInfo",
            "inputType": "arrow.flight.protocol.FlightDescriptor",
            "outputType": "arrow.flight.protocol.PollInfo",
            "clientStreaming": false,
            "serverStreaming": false,
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 4178,
                "line": 92,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 4235,
                "line": 92,
                "column": 60
              },
              "leadingComments": "For a given FlightDescriptor, start a query and get information\nto poll its execution status. This is a useful interface if the\nquery may be a long-running query. The first PollFlightInfo call\nshould return as quickly as possible. (GetFlightInfo doesn't\nreturn until the query is complete.)\n\nA client can consume any available results before\nthe query is completed. See PollInfo.info for details.\n\nA client can poll the updated query status by calling\nPollFlightInfo() with PollInfo.flight_descriptor. A server\nshould not respond until the result would be different from last\ntime. That way, the client can \"long poll\" for updates\nwithout constantly making requests. Clients can set a short timeout\nto avoid blocking calls if desired.\n\nA client can't use PollInfo.flight_descriptor after\nPollInfo.expiration_time passes. A server might not accept the\nretry descriptor anymore and the query may be cancelled.\n\nA client may use the CancelFlightInfo action with\nPollInfo.info to cancel the running query."
            }
          },
          {
            "name": "GetSchema",
            "inputType": "arrow.flight.protocol.FlightDescriptor",
            "outputType": "arrow.flight.protocol.SchemaResult",
            "clientStreaming": false,
            "serverStreaming": false,
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 4532,
                "line": 100,
                "column": 4
              },
              "end": {
                "source": "Flight.proto",
                "offset": 4588,
                "line": 100,
                "column": 60
              },
              "leadingComments": "For a given FlightDescriptor, get the Schema as described in Schema.fbs::Schema\nThis is used when a consumer needs the Schema of flight stream. Similar to\nGetFlightInfo this interface may generate a new flight that was not previously\navailable in ListFlights."
            }
          },
          {
            "name": "DoGet",
            "inputType": "arrow.flight.protocol.Ticket",
            "outputType": "arrow.flight.protocol.FlightData",
            "clientStreaming": false,
            "serverStreaming": true,
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 4909,
                "line": 108,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 4956,
                "line": 108,
                "column": 50
              },
              "leadingComments": "Retrieve a single stream associated with a particular descriptor\nassociated with the referenced ticket. A Flight can be composed of one or\nmore streams where each stream can be retrieved using a separate opaque\nticket that the flight service uses for managing a collection of streams."
            }
          },
          {
            "name": "DoPut",
            "inputType": "arrow.flight.protocol.FlightData",
            "outputType": "arrow.flight.protocol.PutResult",
            "clientStreaming": true,
            "serverStreaming": true,
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 5421,
                "line": 118,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 5478,
                "line": 118,
                "column": 60
              },
              "leadingComments": "Push a stream to the flight service associated with a particular\nflight stream. This allows a client of a flight service to upload a stream\nof data. Depending on the particular flight service, a client consumer\ncould be allowed to upload a single stream per descriptor or an unlimited\nnumber. In the latter, the service might implement a 'seal' action that\ncan be applied to a descriptor once all streams are uploaded."
            }
          },
          {
            "name": "DoExchange",
            "inputType": "arrow.flight.protocol.FlightData",
            "outputType": "arrow.flight.protocol.FlightData",
            "clientStreaming": true,
            "serverStreaming": true,
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 5826,
                "line": 127,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 5889,
                "line": 127,
                "column": 66
              },
              "leadingComments": "Open a bidirectional data channel for a given descriptor. This\nallows clients to send and receive arbitrary Arrow data and\napplication-specific metadata in a single logical stream. In\ncontrast to DoGet/DoPut, this is more suited for clients\noffloading computation (rather than storage) to a Flight service."
            }
          },
          {
            "name": "DoAction",
            "inputType": "arrow.flight.protocol.Action",
            "outputType": "arrow.flight.protocol.Result",
            "clientStreaming": false,
            "serverStreaming": true,
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 6305,
                "line": 137,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 6351,
                "line": 137,
                "column": 49
              },
              "leadingComments": "Flight services can support an arbitrary number of simple actions in\naddition to the possible ListFlights, GetFlightInfo, DoGet, DoPut\noperations that are potentially available. DoAction allows a flight client\nto do a specific action against a flight service. An action includes\nopaque request and response objects that are specific to the type action\nbeing undertaken."
            }
          },
          {
            "name": "ListActions",
            "inputType": "arrow.flight.protocol.Empty",
            "outputType": "arrow.flight.protocol.ActionType",
            "clientStreaming": false,
            "serverStreaming": true,
            "options": [],
            "span": {
              "start": {
                "source": "Flight.proto",
                "offset": 6571,
                "line": 144,
                "column": 3
              },
              "end": {
                "source": "Flight.proto",
                "offset": 6623,
                "line": 144,
                "column": 55
              },
              "leadingComments": "A flight service exposes all of the available action types that it has\nalong with descriptions. This allows different flight consumers to\nunderstand the capabilities of the flight service."
            }
          }
        ],
        "options": [],
        "span": {
          "start": {
            "source": "Flight.proto",
            "offset": 1375,
            "line": 34,
            "column": 1
          },
          "end": {
            "source": "Flight.proto",
            "offset": 6625,
            "line": 145,
            "column": 1
          },
          "leadingComments": "A flight service is an endpoint for retrieving or storing Arrow data. A\nflight service can expose one or more predefined endpoints that can be\naccessed using the Arrow Flight Protocol. Additionally, a flight service\ncan expose a set of actions that are available."
        }
      }
    ]
  ]),
  "extensions": new Map([])
} as unknown as $$protobuf_schema.FileDescriptor);
export const protobufSchema = $$protobuf_runtime.defaultRegistry;
/**
 * The full set of known editions.
 */
const _wkt_google_protobuf_Edition = {
  /**
   * A placeholder for an unknown edition value.
   */
  "EDITION_UNKNOWN": 0,
  /**
   * A placeholder edition for specifying default behaviors *before* a feature
   * was first introduced.  This is effectively an "infinite past".
   */
  "EDITION_LEGACY": 900,
  /**
   * Legacy syntax "editions".  These pre-date editions, but behave much like
   * distinct editions.  These can't be used to specify the edition of proto
   * files, but feature definitions must supply proto2/proto3 defaults for
   * backwards compatibility.
   */
  "EDITION_PROTO2": 998,
  "EDITION_PROTO3": 999,
  /**
   * Editions that have been released.  The specific values are arbitrary and
   * should not be depended on, but they will always be time-ordered for easy
   * comparison.
   */
  "EDITION_2023": 1000,
  "EDITION_2024": 1001,
  "EDITION_2026": 1002,
  /**
   * A placeholder edition for developing and testing unscheduled features.
   */
  "EDITION_UNSTABLE": 9999,
  /**
   * Placeholder editions for testing feature resolution.  These should not be
   * used or relied on outside of tests.
   */
  "EDITION_1_TEST_ONLY": 1,
  "EDITION_2_TEST_ONLY": 2,
  "EDITION_99997_TEST_ONLY": 99997,
  "EDITION_99998_TEST_ONLY": 99998,
  "EDITION_99999_TEST_ONLY": 99999,
  /**
   * Placeholder for specifying unbounded edition support.  This should only
   * ever be used by plugins that can expect to never require any changes to
   * support a new edition.
   */
  "EDITION_MAX": 2147483647,
} as const;
/**
 * The full set of known editions.
 */
type _wkt_google_protobuf_Edition = 0 | 900 | 998 | 999 | 1000 | 1001 | 1002 | 9999 | 1 | 2 | 99997 | 99998 | 99999 | 2147483647;
/**
 * The verification state of the extension range.
 */
const _wkt_google_protobuf_ExtensionRangeOptions_VerificationState = {
  /**
   * All the extensions of the range must be declared.
   */
  "DECLARATION": 0,
  "UNVERIFIED": 1,
} as const;
/**
 * The verification state of the extension range.
 */
type _wkt_google_protobuf_ExtensionRangeOptions_VerificationState = 0 | 1;
const _wkt_google_protobuf_FeatureSet_EnforceNamingStyle = {
  "ENFORCE_NAMING_STYLE_UNKNOWN": 0,
  "STYLE2024": 1,
  "STYLE_LEGACY": 2,
  "STYLE2026": 3,
} as const;
type _wkt_google_protobuf_FeatureSet_EnforceNamingStyle = 0 | 1 | 2 | 3;
const _wkt_google_protobuf_FeatureSet_EnumType = {
  "ENUM_TYPE_UNKNOWN": 0,
  "OPEN": 1,
  "CLOSED": 2,
} as const;
type _wkt_google_protobuf_FeatureSet_EnumType = 0 | 1 | 2;
const _wkt_google_protobuf_FeatureSet_FieldPresence = {
  "FIELD_PRESENCE_UNKNOWN": 0,
  "EXPLICIT": 1,
  "IMPLICIT": 2,
  "LEGACY_REQUIRED": 3,
} as const;
type _wkt_google_protobuf_FeatureSet_FieldPresence = 0 | 1 | 2 | 3;
const _wkt_google_protobuf_FeatureSet_JsonFormat = {
  "JSON_FORMAT_UNKNOWN": 0,
  "ALLOW": 1,
  "LEGACY_BEST_EFFORT": 2,
} as const;
type _wkt_google_protobuf_FeatureSet_JsonFormat = 0 | 1 | 2;
const _wkt_google_protobuf_FeatureSet_MessageEncoding = {
  "MESSAGE_ENCODING_UNKNOWN": 0,
  "LENGTH_PREFIXED": 1,
  "DELIMITED": 2,
} as const;
type _wkt_google_protobuf_FeatureSet_MessageEncoding = 0 | 1 | 2;
const _wkt_google_protobuf_FeatureSet_ProtoLimitsFeature_EnforceProtoLimits = {
  "PROTO_LIMITS_UNKNOWN": 0,
  /**
   * Default pre-EDITION_2026: there are no limit enforcement at the protoc
   * level. Practical limits still exist, but they will tend to fail while
   * compiling protoc-generated code, and these limits tend to be language
   * or toolchain specific.
   */
  "LEGACY_NO_EXPLICIT_LIMITS": 1,
  /**
   * A set of limits enforced by Edition 2026 by default. For a detailed
   * list of all the limits please consult the Edition 2026 documentation.
   */
  "PROTO_LIMITS2026": 2,
} as const;
type _wkt_google_protobuf_FeatureSet_ProtoLimitsFeature_EnforceProtoLimits = 0 | 1 | 2;
const _wkt_google_protobuf_FeatureSet_RepeatedFieldEncoding = {
  "REPEATED_FIELD_ENCODING_UNKNOWN": 0,
  "PACKED": 1,
  "EXPANDED": 2,
} as const;
type _wkt_google_protobuf_FeatureSet_RepeatedFieldEncoding = 0 | 1 | 2;
const _wkt_google_protobuf_FeatureSet_Utf8Validation = {
  "UTF8_VALIDATION_UNKNOWN": 0,
  "VERIFY": 2,
  "NONE": 3,
} as const;
type _wkt_google_protobuf_FeatureSet_Utf8Validation = 0 | 2 | 3;
const _wkt_google_protobuf_FeatureSet_VisibilityFeature_DefaultSymbolVisibility = {
  "DEFAULT_SYMBOL_VISIBILITY_UNKNOWN": 0,
  /**
   * Default pre-EDITION_2024, all UNSET visibility are export.
   */
  "EXPORT_ALL": 1,
  /**
   * All top-level symbols default to export, nested default to local.
   */
  "EXPORT_TOP_LEVEL": 2,
  /**
   * All symbols default to local.
   */
  "LOCAL_ALL": 3,
  /**
   * All symbols local by default. Nested types cannot be exported.
   * With special case caveat for message { enum {} reserved 1 to max; }
   * This is the recommended setting for new protos.
   */
  "STRICT": 4,
} as const;
type _wkt_google_protobuf_FeatureSet_VisibilityFeature_DefaultSymbolVisibility = 0 | 1 | 2 | 3 | 4;
const _wkt_google_protobuf_FieldDescriptorProto_Label = {
  /**
   * 0 is reserved for errors
   */
  "LABEL_OPTIONAL": 1,
  "LABEL_REPEATED": 3,
  /**
   * The required label is only allowed in google.protobuf.  In proto3 and Editions
   * it's explicitly prohibited.  In Editions, the `field_presence` feature
   * can be used to get this behavior.
   */
  "LABEL_REQUIRED": 2,
} as const;
type _wkt_google_protobuf_FieldDescriptorProto_Label = 1 | 3 | 2;
const _wkt_google_protobuf_FieldDescriptorProto_Type = {
  /**
   * 0 is reserved for errors.
   * Order is weird for historical reasons.
   */
  "TYPE_DOUBLE": 1,
  "TYPE_FLOAT": 2,
  /**
   * Not ZigZag encoded.  Negative numbers take 10 bytes.  Use TYPE_SINT64 if
   * negative values are likely.
   */
  "TYPE_INT64": 3,
  "TYPE_UINT64": 4,
  /**
   * Not ZigZag encoded.  Negative numbers take 10 bytes.  Use TYPE_SINT32 if
   * negative values are likely.
   */
  "TYPE_INT32": 5,
  "TYPE_FIXED64": 6,
  "TYPE_FIXED32": 7,
  "TYPE_BOOL": 8,
  "TYPE_STRING": 9,
  /**
   * Tag-delimited aggregate.
   * Group type is deprecated and not supported after google.protobuf. However, Proto3
   * implementations should still be able to parse the group wire format and
   * treat group fields as unknown fields.  In Editions, the group wire format
   * can be enabled via the `message_encoding` feature.
   */
  "TYPE_GROUP": 10,
  /**
   * Length-delimited aggregate.
   */
  "TYPE_MESSAGE": 11,
  /**
   * New in version 2.
   */
  "TYPE_BYTES": 12,
  "TYPE_UINT32": 13,
  "TYPE_ENUM": 14,
  "TYPE_SFIXED32": 15,
  "TYPE_SFIXED64": 16,
  /**
   * Uses ZigZag encoding.
   */
  "TYPE_SINT32": 17,
  /**
   * Uses ZigZag encoding.
   */
  "TYPE_SINT64": 18,
} as const;
type _wkt_google_protobuf_FieldDescriptorProto_Type = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18;
const _wkt_google_protobuf_FieldOptions_CType = {
  /**
   * Default mode.
   */
  "STRING": 0,
  /**
   * The option [ctype=CORD] may be applied to a non-repeated field of type
   * "bytes". It indicates that in C++, the data should be stored in a Cord
   * instead of a string.  For very large strings, this may reduce memory
   * fragmentation. It may also allow better performance when parsing from a
   * Cord, or when parsing with aliasing enabled, as the parsed Cord may then
   * alias the original buffer.
   */
  "CORD": 1,
  "STRING_PIECE": 2,
} as const;
type _wkt_google_protobuf_FieldOptions_CType = 0 | 1 | 2;
const _wkt_google_protobuf_FieldOptions_JSType = {
  /**
   * Use the default type.
   */
  "JS_NORMAL": 0,
  /**
   * Use JavaScript strings.
   */
  "JS_STRING": 1,
  /**
   * Use JavaScript numbers.
   */
  "JS_NUMBER": 2,
} as const;
type _wkt_google_protobuf_FieldOptions_JSType = 0 | 1 | 2;
/**
 * If set to RETENTION_SOURCE, the option will be omitted from the binary.
 */
const _wkt_google_protobuf_FieldOptions_OptionRetention = {
  "RETENTION_UNKNOWN": 0,
  "RETENTION_RUNTIME": 1,
  "RETENTION_SOURCE": 2,
} as const;
/**
 * If set to RETENTION_SOURCE, the option will be omitted from the binary.
 */
type _wkt_google_protobuf_FieldOptions_OptionRetention = 0 | 1 | 2;
/**
 * This indicates the types of entities that the field may apply to when used
 * as an option. If it is unset, then the field may be freely used as an
 * option on any kind of entity.
 */
const _wkt_google_protobuf_FieldOptions_OptionTargetType = {
  "TARGET_TYPE_UNKNOWN": 0,
  "TARGET_TYPE_FILE": 1,
  "TARGET_TYPE_EXTENSION_RANGE": 2,
  "TARGET_TYPE_MESSAGE": 3,
  "TARGET_TYPE_FIELD": 4,
  "TARGET_TYPE_ONEOF": 5,
  "TARGET_TYPE_ENUM": 6,
  "TARGET_TYPE_ENUM_ENTRY": 7,
  "TARGET_TYPE_SERVICE": 8,
  "TARGET_TYPE_METHOD": 9,
} as const;
/**
 * This indicates the types of entities that the field may apply to when used
 * as an option. If it is unset, then the field may be freely used as an
 * option on any kind of entity.
 */
type _wkt_google_protobuf_FieldOptions_OptionTargetType = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
/**
 * Generated classes can be optimized for speed or code size.
 */
const _wkt_google_protobuf_FileOptions_OptimizeMode = {
  /**
   * Generate complete code for parsing, serialization,
   */
  "SPEED": 1,
  /**
   * etc.
   *
   * Use ReflectionOps to implement these methods.
   */
  "CODE_SIZE": 2,
  /**
   * Generate code using MessageLite and the lite runtime.
   */
  "LITE_RUNTIME": 3,
} as const;
/**
 * Generated classes can be optimized for speed or code size.
 */
type _wkt_google_protobuf_FileOptions_OptimizeMode = 1 | 2 | 3;
/**
 * Represents the identified object's effect on the element in the original
 * .proto file.
 */
const _wkt_google_protobuf_GeneratedCodeInfo_Annotation_Semantic = {
  /**
   * There is no effect or the effect is indescribable.
   */
  "NONE": 0,
  /**
   * The element is set or otherwise mutated.
   */
  "SET": 1,
  /**
   * An alias to the element is returned.
   */
  "ALIAS": 2,
} as const;
/**
 * Represents the identified object's effect on the element in the original
 * .proto file.
 */
type _wkt_google_protobuf_GeneratedCodeInfo_Annotation_Semantic = 0 | 1 | 2;
/**
 * Is this method side-effect-free (or safe in HTTP parlance), or idempotent,
 * or neither? HTTP based RPC implementation may choose GET verb for safe
 * methods, and PUT verb for idempotent methods instead of the default POST.
 */
const _wkt_google_protobuf_MethodOptions_IdempotencyLevel = {
  "IDEMPOTENCY_UNKNOWN": 0,
  /**
   * implies idempotent
   */
  "NO_SIDE_EFFECTS": 1,
  /**
   * idempotent, but may have side effects
   */
  "IDEMPOTENT": 2,
} as const;
/**
 * Is this method side-effect-free (or safe in HTTP parlance), or idempotent,
 * or neither? HTTP based RPC implementation may choose GET verb for safe
 * methods, and PUT verb for idempotent methods instead of the default POST.
 */
type _wkt_google_protobuf_MethodOptions_IdempotencyLevel = 0 | 1 | 2;
/**
 * Describes the 'visibility' of a symbol with respect to the proto import
 * system. Symbols can only be imported when the visibility rules do not prevent
 * it (ex: local symbols cannot be imported).  Visibility modifiers can only set
 * on `message` and `enum` as they are the only types available to be referenced
 * from other files.
 */
const _wkt_google_protobuf_SymbolVisibility = {
  "VISIBILITY_UNSET": 0,
  "VISIBILITY_LOCAL": 1,
  "VISIBILITY_EXPORT": 2,
} as const;
/**
 * Describes the 'visibility' of a symbol with respect to the proto import
 * system. Symbols can only be imported when the visibility rules do not prevent
 * it (ex: local symbols cannot be imported).  Visibility modifiers can only set
 * on `message` and `enum` as they are the only types available to be referenced
 * from other files.
 */
type _wkt_google_protobuf_SymbolVisibility = 0 | 1 | 2;
/**
 * Describes a message type.
 */
interface _wkt_google_protobuf_DescriptorProto {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.DescriptorProto">;
  "name"?: string;
  "field": _wkt_google_protobuf_FieldDescriptorProto[];
  "extension": _wkt_google_protobuf_FieldDescriptorProto[];
  "nestedType": _wkt_google_protobuf_DescriptorProto[];
  "enumType": _wkt_google_protobuf_EnumDescriptorProto[];
  "extensionRange": _wkt_google_protobuf_DescriptorProto_ExtensionRange[];
  "oneofDecl": _wkt_google_protobuf_OneofDescriptorProto[];
  "options"?: _wkt_google_protobuf_MessageOptions;
  "reservedRange": _wkt_google_protobuf_DescriptorProto_ReservedRange[];
  /**
   * Reserved field names, which may not be used by fields in the same message.
   * A given name may only be reserved once.
   */
  "reservedName": string[];
  /**
   * Support for `export` and `local` keywords on enums.
   */
  "visibility"?: _wkt_google_protobuf_SymbolVisibility;
}
interface _wkt_google_protobuf_DescriptorProto_ExtensionRange {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.DescriptorProto.ExtensionRange">;
  /**
   * Inclusive.
   */
  "start"?: number;
  /**
   * Exclusive.
   */
  "end"?: number;
  "options"?: _wkt_google_protobuf_ExtensionRangeOptions;
}
/**
 * Range of reserved tag numbers. Reserved tag numbers may not be used by
 * fields or extension ranges in the same message. Reserved ranges may
 * not overlap.
 */
interface _wkt_google_protobuf_DescriptorProto_ReservedRange {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.DescriptorProto.ReservedRange">;
  /**
   * Inclusive.
   */
  "start"?: number;
  /**
   * Exclusive.
   */
  "end"?: number;
}
/**
 * Describes an enum type.
 */
interface _wkt_google_protobuf_EnumDescriptorProto {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.EnumDescriptorProto">;
  "name"?: string;
  "value": _wkt_google_protobuf_EnumValueDescriptorProto[];
  "options"?: _wkt_google_protobuf_EnumOptions;
  /**
   * Range of reserved numeric values. Reserved numeric values may not be used
   * by enum values in the same enum declaration. Reserved ranges may not
   * overlap.
   */
  "reservedRange": _wkt_google_protobuf_EnumDescriptorProto_EnumReservedRange[];
  /**
   * Reserved enum value names, which may not be reused. A given name may only
   * be reserved once.
   */
  "reservedName": string[];
  /**
   * Support for `export` and `local` keywords on enums.
   */
  "visibility"?: _wkt_google_protobuf_SymbolVisibility;
}
/**
 * Range of reserved numeric values. Reserved values may not be used by
 * entries in the same enum. Reserved ranges may not overlap.
 *
 * Note that this is distinct from DescriptorProto.ReservedRange in that it
 * is inclusive such that it can appropriately represent the entire int32
 * domain.
 */
interface _wkt_google_protobuf_EnumDescriptorProto_EnumReservedRange {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.EnumDescriptorProto.EnumReservedRange">;
  /**
   * Inclusive.
   */
  "start"?: number;
  /**
   * Inclusive.
   */
  "end"?: number;
}
interface _wkt_google_protobuf_EnumOptions {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.EnumOptions">;
  /**
   * Set this option to true to allow mapping different tag names to the same
   * value.
   */
  "allowAlias"?: boolean;
  /**
   * Is this enum deprecated?
   * Depending on the target platform, this can emit Deprecated annotations
   * for the enum, or it will be completely ignored; in the very least, this
   * is a formalization for deprecating enums.
   */
  "deprecated"?: boolean;
  /**
   * Enable the legacy handling of JSON field name conflicts.  This lowercases
   * and strips underscored from the fields before comparison in proto3 only.
   * The new behavior takes `json_name` into account and applies to proto2 as
   * well.
   * TODO Remove this legacy behavior once downstream teams have
   * had time to migrate.
   */
  "deprecatedLegacyJsonFieldConflicts"?: boolean;
  /**
   * Any features defined in the specific edition.
   * WARNING: This field should only be used by protobuf plugins or special
   * cases like the proto compiler. Other uses are discouraged and
   * developers should rely on the protoreflect APIs for their client language.
   */
  "features"?: _wkt_google_protobuf_FeatureSet;
  /**
   * The parser stores options it doesn't recognize here. See above.
   */
  "uninterpretedOption": _wkt_google_protobuf_UninterpretedOption[];
}
/**
 * Describes a value within an enum.
 */
interface _wkt_google_protobuf_EnumValueDescriptorProto {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.EnumValueDescriptorProto">;
  "name"?: string;
  "number"?: number;
  "options"?: _wkt_google_protobuf_EnumValueOptions;
}
interface _wkt_google_protobuf_EnumValueOptions {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.EnumValueOptions">;
  /**
   * Is this enum value deprecated?
   * Depending on the target platform, this can emit Deprecated annotations
   * for the enum value, or it will be completely ignored; in the very least,
   * this is a formalization for deprecating enum values.
   */
  "deprecated"?: boolean;
  /**
   * Any features defined in the specific edition.
   * WARNING: This field should only be used by protobuf plugins or special
   * cases like the proto compiler. Other uses are discouraged and
   * developers should rely on the protoreflect APIs for their client language.
   */
  "features"?: _wkt_google_protobuf_FeatureSet;
  /**
   * Indicate that fields annotated with this enum value should not be printed
   * out when using debug formats, e.g. when the field contains sensitive
   * credentials.
   */
  "debugRedact"?: boolean;
  /**
   * Information about the support window of a feature value.
   */
  "featureSupport"?: _wkt_google_protobuf_FieldOptions_FeatureSupport;
  /**
   * The parser stores options it doesn't recognize here. See above.
   */
  "uninterpretedOption": _wkt_google_protobuf_UninterpretedOption[];
}
interface _wkt_google_protobuf_ExtensionRangeOptions {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.ExtensionRangeOptions">;
  /**
   * The parser stores options it doesn't recognize here. See above.
   */
  "uninterpretedOption": _wkt_google_protobuf_UninterpretedOption[];
  /**
   * For external users: DO NOT USE. We are in the process of open sourcing
   * extension declaration and executing internal cleanups before it can be
   * used externally.
   */
  "declaration": _wkt_google_protobuf_ExtensionRangeOptions_Declaration[];
  /**
   * Any features defined in the specific edition.
   */
  "features"?: _wkt_google_protobuf_FeatureSet;
  /**
   * The verification state of the range.
   * TODO: flip the default to DECLARATION once all empty ranges
   * are marked as UNVERIFIED.
   */
  "verification"?: _wkt_google_protobuf_ExtensionRangeOptions_VerificationState;
}
interface _wkt_google_protobuf_ExtensionRangeOptions_Declaration {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.ExtensionRangeOptions.Declaration">;
  /**
   * The extension number declared within the extension range.
   */
  "number"?: number;
  /**
   * The fully-qualified name of the extension field. There must be a leading
   * dot in front of the full name.
   */
  "fullName"?: string;
  /**
   * The fully-qualified type name of the extension field. Unlike
   * Metadata.type, Declaration.type must have a leading dot for messages
   * and enums.
   */
  "type"?: string;
  /**
   * If true, indicates that the number is reserved in the extension range,
   * and any extension field with the number will fail to compile. Set this
   * when a declared extension field is deleted.
   */
  "reserved"?: boolean;
  /**
   * If true, indicates that the extension must be defined as repeated.
   * Otherwise the extension must be defined as optional.
   */
  "repeated"?: boolean;
}
/**
 * ===================================================================
 * Features
 *
 * TODO Enums in C++ gencode (and potentially other languages) are
 * not well scoped.  This means that each of the feature enums below can clash
 * with each other.  The short names we've chosen maximize call-site
 * readability, but leave us very open to this scenario.  A future feature will
 * be designed and implemented to handle this, hopefully before we ever hit a
 * conflict here.
 */
interface _wkt_google_protobuf_FeatureSet {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FeatureSet">;
  "fieldPresence"?: _wkt_google_protobuf_FeatureSet_FieldPresence;
  "enumType"?: _wkt_google_protobuf_FeatureSet_EnumType;
  "repeatedFieldEncoding"?: _wkt_google_protobuf_FeatureSet_RepeatedFieldEncoding;
  "utf8Validation"?: _wkt_google_protobuf_FeatureSet_Utf8Validation;
  "messageEncoding"?: _wkt_google_protobuf_FeatureSet_MessageEncoding;
  "jsonFormat"?: _wkt_google_protobuf_FeatureSet_JsonFormat;
  "enforceNamingStyle"?: _wkt_google_protobuf_FeatureSet_EnforceNamingStyle;
  "defaultSymbolVisibility"?: _wkt_google_protobuf_FeatureSet_VisibilityFeature_DefaultSymbolVisibility;
  "enforceProtoLimits"?: _wkt_google_protobuf_FeatureSet_ProtoLimitsFeature_EnforceProtoLimits;
}
interface _wkt_google_protobuf_FeatureSet_ProtoLimitsFeature {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FeatureSet.ProtoLimitsFeature">;
}
interface _wkt_google_protobuf_FeatureSet_VisibilityFeature {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FeatureSet.VisibilityFeature">;
}
/**
 * A compiled specification for the defaults of a set of features.  These
 * messages are generated from FeatureSet extensions and can be used to seed
 * feature resolution. The resolution with this object becomes a simple search
 * for the closest matching edition, followed by proto merges.
 */
interface _wkt_google_protobuf_FeatureSetDefaults {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FeatureSetDefaults">;
  "defaults": _wkt_google_protobuf_FeatureSetDefaults_FeatureSetEditionDefault[];
  /**
   * The minimum supported edition (inclusive) when this was constructed.
   * Editions before this will not have defaults.
   */
  "minimumEdition"?: _wkt_google_protobuf_Edition;
  /**
   * The maximum known edition (inclusive) when this was constructed. Editions
   * after this will not have reliable defaults.
   */
  "maximumEdition"?: _wkt_google_protobuf_Edition;
}
/**
 * A map from every known edition with a unique set of defaults to its
 * defaults. Not all editions may be contained here.  For a given edition,
 * the defaults at the closest matching edition ordered at or before it should
 * be used.  This field must be in strict ascending order by edition.
 */
interface _wkt_google_protobuf_FeatureSetDefaults_FeatureSetEditionDefault {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault">;
  "edition"?: _wkt_google_protobuf_Edition;
  /**
   * Defaults of features that can be overridden in this edition.
   */
  "overridableFeatures"?: _wkt_google_protobuf_FeatureSet;
  /**
   * Defaults of features that can't be overridden in this edition.
   */
  "fixedFeatures"?: _wkt_google_protobuf_FeatureSet;
}
/**
 * Describes a field within a message.
 */
interface _wkt_google_protobuf_FieldDescriptorProto {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FieldDescriptorProto">;
  "name"?: string;
  "number"?: number;
  "label"?: _wkt_google_protobuf_FieldDescriptorProto_Label;
  /**
   * If type_name is set, this need not be set.  If both this and type_name
   * are set, this must be one of TYPE_ENUM, TYPE_MESSAGE or TYPE_GROUP.
   */
  "type"?: _wkt_google_protobuf_FieldDescriptorProto_Type;
  /**
   * For message and enum types, this is the name of the type.  If the name
   * starts with a '.', it is fully-qualified.  Otherwise, C++-like scoping
   * rules are used to find the type (i.e. first the nested types within this
   * message are searched, then within the parent, on up to the root
   * namespace).
   */
  "typeName"?: string;
  /**
   * For extensions, this is the name of the type being extended.  It is
   * resolved in the same manner as type_name.
   */
  "extendee"?: string;
  /**
   * For numeric types, contains the original text representation of the value.
   * For booleans, "true" or "false".
   * For strings, contains the default text contents (not escaped in any way).
   * For bytes, contains the C escaped value.  All bytes >= 128 are escaped.
   */
  "defaultValue"?: string;
  /**
   * If set, gives the index of a oneof in the containing type's oneof_decl
   * list.  This field is a member of that oneof.
   */
  "oneofIndex"?: number;
  /**
   * JSON name of this field. The value is set by protocol compiler. If the
   * user has set a "json_name" option on this field, that option's value
   * will be used. Otherwise, it's deduced from the field's name by converting
   * it to camelCase.
   */
  "jsonName"?: string;
  "options"?: _wkt_google_protobuf_FieldOptions;
  /**
   * If true, this is a proto3 "optional". When a proto3 field is optional, it
   * tracks presence regardless of field type.
   *
   * When proto3_optional is true, this field must belong to a oneof to signal
   * to old proto3 clients that presence is tracked for this field. This oneof
   * is known as a "synthetic" oneof, and this field must be its sole member
   * (each proto3 optional field gets its own synthetic oneof). Synthetic oneofs
   * exist in the descriptor only, and do not generate any API. Synthetic oneofs
   * must be ordered after all "real" oneofs.
   *
   * For message fields, proto3_optional doesn't create any semantic change,
   * since non-repeated message fields always track presence. However it still
   * indicates the semantic detail of whether the user wrote "optional" or not.
   * This can be useful for round-tripping the .proto file. For consistency we
   * give message fields a synthetic oneof also, even though it is not required
   * to track presence. This is especially important because the parser can't
   * tell if a field is a message or an enum, so it must always create a
   * synthetic oneof.
   *
   * Proto2 optional fields do not set this flag, because they already indicate
   * optional with `LABEL_OPTIONAL`.
   */
  "proto3Optional"?: boolean;
}
interface _wkt_google_protobuf_FieldOptions {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FieldOptions">;
  /**
   * NOTE: ctype is deprecated. Use `features.(pb.cpp).string_type` instead.
   * The ctype option instructs the C++ code generator to use a different
   * representation of the field than it normally would.  See the specific
   * options below.  This option is only implemented to support use of
   * [ctype=CORD] and [ctype=STRING] (the default) on non-repeated fields of
   * type "bytes" in the open source release.
   * TODO: make ctype actually deprecated.
   */
  "ctype"?: _wkt_google_protobuf_FieldOptions_CType;
  /**
   * The packed option can be enabled for repeated primitive fields to enable
   * a more efficient representation on the wire. Rather than repeatedly
   * writing the tag and type for each element, the entire array is encoded as
   * a single length-delimited blob. In proto3, only explicit setting it to
   * false will avoid using packed encoding.  This option is prohibited in
   * Editions, but the `repeated_field_encoding` feature can be used to control
   * the behavior.
   */
  "packed"?: boolean;
  /**
   * The jstype option determines the JavaScript type used for values of the
   * field.  The option is permitted only for 64 bit integral and fixed types
   * (int64, uint64, sint64, fixed64, sfixed64).  A field with jstype JS_STRING
   * is represented as JavaScript string, which avoids loss of precision that
   * can happen when a large value is converted to a floating point JavaScript.
   * Specifying JS_NUMBER for the jstype causes the generated JavaScript code to
   * use the JavaScript "number" type.  The behavior of the default option
   * JS_NORMAL is implementation dependent.
   *
   * This option is an enum to permit additional types to be added, e.g.
   * goog.math.Integer.
   */
  "jstype"?: _wkt_google_protobuf_FieldOptions_JSType;
  /**
   * Should this field be parsed lazily?  Lazy applies only to message-type
   * fields.  It means that when the outer message is initially parsed, the
   * inner message's contents will not be parsed but instead stored in encoded
   * form.  The inner message will actually be parsed when it is first accessed.
   *
   * This is only a hint.  Implementations are free to choose whether to use
   * eager or lazy parsing regardless of the value of this option.  However,
   * setting this option true suggests that the protocol author believes that
   * using lazy parsing on this field is worth the additional bookkeeping
   * overhead typically needed to implement it.
   *
   * This option does not affect the public interface of any generated code;
   * all method signatures remain the same.  Furthermore, thread-safety of the
   * interface is not affected by this option; const methods remain safe to
   * call from multiple threads concurrently, while non-const methods continue
   * to require exclusive access.
   *
   * Note that lazy message fields are still eagerly verified to check
   * ill-formed wireformat or missing required fields. Calling IsInitialized()
   * on the outer message would fail if the inner message has missing required
   * fields. Failed verification would result in parsing failure (except when
   * uninitialized messages are acceptable).
   */
  "lazy"?: boolean;
  /**
   * unverified_lazy does no correctness checks on the byte stream. This should
   * only be used where lazy with verification is prohibitive for performance
   * reasons.
   */
  "unverifiedLazy"?: boolean;
  /**
   * Is this field deprecated?
   * Depending on the target platform, this can emit Deprecated annotations
   * for accessors, or it will be completely ignored; in the very least, this
   * is a formalization for deprecating fields.
   */
  "deprecated"?: boolean;
  /**
   * DEPRECATED. DO NOT USE!
   * For Google-internal migration only. Do not use.
   */
  "weak"?: boolean;
  /**
   * Indicate that the field value should not be printed out when using debug
   * formats, e.g. when the field contains sensitive credentials.
   */
  "debugRedact"?: boolean;
  "retention"?: _wkt_google_protobuf_FieldOptions_OptionRetention;
  "targets": _wkt_google_protobuf_FieldOptions_OptionTargetType[];
  "editionDefaults": _wkt_google_protobuf_FieldOptions_EditionDefault[];
  /**
   * Any features defined in the specific edition.
   * WARNING: This field should only be used by protobuf plugins or special
   * cases like the proto compiler. Other uses are discouraged and
   * developers should rely on the protoreflect APIs for their client language.
   */
  "features"?: _wkt_google_protobuf_FeatureSet;
  "featureSupport"?: _wkt_google_protobuf_FieldOptions_FeatureSupport;
  /**
   * The parser stores options it doesn't recognize here. See above.
   */
  "uninterpretedOption": _wkt_google_protobuf_UninterpretedOption[];
}
interface _wkt_google_protobuf_FieldOptions_EditionDefault {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FieldOptions.EditionDefault">;
  "edition"?: _wkt_google_protobuf_Edition;
  /**
   * Textproto value.
   */
  "value"?: string;
}
/**
 * Information about the support window of a feature.
 */
interface _wkt_google_protobuf_FieldOptions_FeatureSupport {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FieldOptions.FeatureSupport">;
  /**
   * The edition that this feature was first available in.  In editions
   * earlier than this one, the default assigned to EDITION_LEGACY will be
   * used, and proto files will not be able to override it.
   */
  "editionIntroduced"?: _wkt_google_protobuf_Edition;
  /**
   * The edition this feature becomes deprecated in.  Using this after this
   * edition may trigger warnings.
   */
  "editionDeprecated"?: _wkt_google_protobuf_Edition;
  /**
   * The deprecation warning text if this feature is used after the edition it
   * was marked deprecated in.
   */
  "deprecationWarning"?: string;
  /**
   * The edition this feature is no longer available in.  In editions after
   * this one, the last default assigned will be used, and proto files will
   * not be able to override it.
   */
  "editionRemoved"?: _wkt_google_protobuf_Edition;
  /**
   * The removal error text if this feature is used after the edition it was
   * removed in.
   */
  "removalError"?: string;
}
/**
 * Describes a complete .proto file.
 */
interface _wkt_google_protobuf_FileDescriptorProto {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FileDescriptorProto">;
  /**
   * file name, relative to root of source tree
   */
  "name"?: string;
  /**
   * e.g. "foo", "foo.bar", etc.
   */
  "package"?: string;
  /**
   * Names of files imported by this file.
   */
  "dependency": string[];
  /**
   * Indexes of the public imported files in the dependency list above.
   */
  "publicDependency": number[];
  /**
   * Indexes of the weak imported files in the dependency list.
   * For Google-internal migration only. Do not use.
   */
  "weakDependency": number[];
  /**
   * Names of files imported by this file purely for the purpose of providing
   * option extensions. These are excluded from the dependency list above.
   */
  "optionDependency": string[];
  /**
   * All top-level definitions in this file.
   */
  "messageType": _wkt_google_protobuf_DescriptorProto[];
  "enumType": _wkt_google_protobuf_EnumDescriptorProto[];
  "service": _wkt_google_protobuf_ServiceDescriptorProto[];
  "extension": _wkt_google_protobuf_FieldDescriptorProto[];
  "options"?: _wkt_google_protobuf_FileOptions;
  /**
   * This field contains optional information about the original source code.
   * You may safely remove this entire field without harming runtime
   * functionality of the descriptors -- the information is needed only by
   * development tools.
   */
  "sourceCodeInfo"?: _wkt_google_protobuf_SourceCodeInfo;
  /**
   * The syntax of the proto file.
   * The supported values are "proto2", "proto3", and "editions".
   *
   * If `edition` is present, this value must be "editions".
   * WARNING: This field should only be used by protobuf plugins or special
   * cases like the proto compiler. Other uses are discouraged and
   * developers should rely on the protoreflect APIs for their client language.
   */
  "syntax"?: string;
  /**
   * The edition of the proto file.
   * WARNING: This field should only be used by protobuf plugins or special
   * cases like the proto compiler. Other uses are discouraged and
   * developers should rely on the protoreflect APIs for their client language.
   */
  "edition"?: _wkt_google_protobuf_Edition;
}
/**
 * The protocol compiler can output a FileDescriptorSet containing the .proto
 * files it parses.
 */
interface _wkt_google_protobuf_FileDescriptorSet {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FileDescriptorSet">;
  "file": _wkt_google_protobuf_FileDescriptorProto[];
}
/**
 * ===================================================================
 * Options
 *
 * Each of the definitions above may have "options" attached.  These are
 * just annotations which may cause code to be generated slightly differently
 * or may contain hints for code that manipulates protocol messages.
 *
 * Clients may define custom options as extensions of the *Options messages.
 * These extensions may not yet be known at parsing time, so the parser cannot
 * store the values in them.  Instead it stores them in a field in the *Options
 * message called uninterpreted_option. This field must have the same name
 * across all *Options messages. We then use this field to populate the
 * extensions when we build a descriptor, at which point all protos have been
 * parsed and so all extensions are known.
 *
 * Extension numbers for custom options may be chosen as follows:
 * * For options which will only be used within a single application or
 *   organization, or for experimental options, use field numbers 50000
 *   through 99999.  It is up to you to ensure that you do not use the
 *   same number for multiple options.
 * * For options which will be published and used publicly by multiple
 *   independent entities, e-mail protobuf-global-extension-registry@google.com
 *   to reserve extension numbers. Simply provide your project name (e.g.
 *   Objective-C plugin) and your project website (if available) -- there's no
 *   need to explain how you intend to use them. Usually you only need one
 *   extension number. You can declare multiple options with only one extension
 *   number by putting them in a sub-message. See the Custom Options section of
 *   the docs for examples:
 *   https://developers.google.com/protocol-buffers/docs/proto#options
 *   If this turns out to be popular, a web service will be set up
 *   to automatically assign option numbers.
 */
interface _wkt_google_protobuf_FileOptions {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.FileOptions">;
  /**
   * Sets the Java package where classes generated from this .proto will be
   * placed.  By default, the proto package is used, but this is often
   * inappropriate because proto packages do not normally start with backwards
   * domain names.
   */
  "javaPackage"?: string;
  /**
   * Controls the name of the wrapper Java class generated for the .proto file.
   * That class will always contain the .proto file's getDescriptor() method as
   * well as any top-level extensions defined in the .proto file.
   * If java_multiple_files is disabled, then all the other classes from the
   * .proto file will be nested inside the single wrapper outer class.
   */
  "javaOuterClassname"?: string;
  /**
   * If enabled, then the Java code generator will generate a separate .java
   * file for each top-level message, enum, and service defined in the .proto
   * file.  Thus, these types will *not* be nested inside the wrapper class
   * named by java_outer_classname.  However, the wrapper class will still be
   * generated to contain the file's getDescriptor() method as well as any
   * top-level extensions defined in the file.
   */
  "javaMultipleFiles"?: boolean;
  /**
   * This option does nothing.
   */
  "javaGenerateEqualsAndHash"?: boolean;
  /**
   * A proto2 file can set this to true to opt in to UTF-8 checking for Java,
   * which will throw an exception if invalid UTF-8 is parsed from the wire or
   * assigned to a string field.
   *
   * TODO: clarify exactly what kinds of field types this option
   * applies to, and update these docs accordingly.
   *
   * Proto3 files already perform these checks. Setting the option explicitly to
   * false has no effect: it cannot be used to opt proto3 files out of UTF-8
   * checks.
   */
  "javaStringCheckUtf8"?: boolean;
  "optimizeFor"?: _wkt_google_protobuf_FileOptions_OptimizeMode;
  /**
   * Sets the Go package where structs generated from this .proto will be
   * placed. If omitted, the Go package will be derived from the following:
   *   - The basename of the package import path, if provided.
   *   - Otherwise, the package statement in the .proto file, if present.
   *   - Otherwise, the basename of the .proto file, without extension.
   */
  "goPackage"?: string;
  /**
   * Should generic services be generated in each language?  "Generic" services
   * are not specific to any particular RPC system.  They are generated by the
   * main code generators in each language (without additional plugins).
   * Generic services were the only kind of service generation supported by
   * early versions of google.protobuf.
   *
   * Generic services are now considered deprecated in favor of using plugins
   * that generate code specific to your particular RPC system.  Therefore,
   * these default to false.  Old code which depends on generic services should
   * explicitly set them to true.
   */
  "ccGenericServices"?: boolean;
  "javaGenericServices"?: boolean;
  "pyGenericServices"?: boolean;
  /**
   * Is this file deprecated?
   * Depending on the target platform, this can emit Deprecated annotations
   * for everything in the file, or it will be completely ignored; in the very
   * least, this is a formalization for deprecating files.
   */
  "deprecated"?: boolean;
  /**
   * Enables the use of arenas for the proto messages in this file. This applies
   * only to generated classes for C++.
   */
  "ccEnableArenas"?: boolean;
  /**
   * Sets the objective c class prefix which is prepended to all objective c
   * generated classes from this .proto. There is no default.
   */
  "objcClassPrefix"?: string;
  /**
   * Namespace for generated classes; defaults to the package.
   */
  "csharpNamespace"?: string;
  /**
   * By default Swift generators will take the proto package and CamelCase it
   * replacing '.' with underscore and use that to prefix the types/symbols
   * defined. When this options is provided, they will use this value instead
   * to prefix the types/symbols defined.
   */
  "swiftPrefix"?: string;
  /**
   * Sets the php class prefix which is prepended to all php generated classes
   * from this .proto. Default is empty.
   */
  "phpClassPrefix"?: string;
  /**
   * Use this option to change the namespace of php generated classes. Default
   * is empty. When this option is empty, the package name will be used for
   * determining the namespace.
   */
  "phpNamespace"?: string;
  /**
   * Use this option to change the namespace of php generated metadata classes.
   * Default is empty. When this option is empty, the proto file name will be
   * used for determining the namespace.
   */
  "phpMetadataNamespace"?: string;
  /**
   * Use this option to change the package of ruby generated classes. Default
   * is empty. When this option is not set, the package name will be used for
   * determining the ruby package.
   */
  "rubyPackage"?: string;
  /**
   * Any features defined in the specific edition.
   * WARNING: This field should only be used by protobuf plugins or special
   * cases like the proto compiler. Other uses are discouraged and
   * developers should rely on the protoreflect APIs for their client language.
   */
  "features"?: _wkt_google_protobuf_FeatureSet;
  /**
   * The parser stores options it doesn't recognize here.
   * See the documentation for the "Options" section above.
   */
  "uninterpretedOption": _wkt_google_protobuf_UninterpretedOption[];
}
/**
 * Describes the relationship between generated code and its original source
 * file. A GeneratedCodeInfo message is associated with only one generated
 * source file, but may contain references to different source .proto files.
 */
interface _wkt_google_protobuf_GeneratedCodeInfo {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.GeneratedCodeInfo">;
  /**
   * An Annotation connects some span of text in generated code to an element
   * of its generating .proto file.
   */
  "annotation": _wkt_google_protobuf_GeneratedCodeInfo_Annotation[];
}
interface _wkt_google_protobuf_GeneratedCodeInfo_Annotation {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.GeneratedCodeInfo.Annotation">;
  /**
   * Identifies the element in the original source .proto file. This field
   * is formatted the same as SourceCodeInfo.Location.path.
   */
  "path": number[];
  /**
   * Identifies the filesystem path to the original source .proto.
   */
  "sourceFile"?: string;
  /**
   * Identifies the starting offset in bytes in the generated code
   * that relates to the identified object.
   */
  "begin"?: number;
  /**
   * Identifies the ending offset in bytes in the generated code that
   * relates to the identified object. The end offset should be one past
   * the last relevant byte (so the length of the text = end - begin).
   */
  "end"?: number;
  "semantic"?: _wkt_google_protobuf_GeneratedCodeInfo_Annotation_Semantic;
}
interface _wkt_google_protobuf_MessageOptions {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.MessageOptions">;
  /**
   * Set true to use the old proto1 MessageSet wire format for extensions.
   * This is provided for backwards-compatibility with the MessageSet wire
   * format.  You should not use this for any other reason:  It's less
   * efficient, has fewer features, and is more complicated.
   *
   * The message must be defined exactly as follows:
   *   message Foo {
   *     option message_set_wire_format = true;
   *     extensions 4 to max;
   *   }
   * Note that the message cannot have any defined fields; MessageSets only
   * have extensions.
   *
   * All extensions of your type must be singular messages; e.g. they cannot
   * be int32s, enums, or repeated messages.
   *
   * Because this is an option, the above two restrictions are not enforced by
   * the protocol compiler.
   */
  "messageSetWireFormat"?: boolean;
  /**
   * Disables the generation of the standard "descriptor()" accessor, which can
   * conflict with a field of the same name.  This is meant to make migration
   * from proto1 easier; new code should avoid fields named "descriptor".
   */
  "noStandardDescriptorAccessor"?: boolean;
  /**
   * Is this message deprecated?
   * Depending on the target platform, this can emit Deprecated annotations
   * for the message, or it will be completely ignored; in the very least,
   * this is a formalization for deprecating messages.
   */
  "deprecated"?: boolean;
  /**
   * Whether the message is an automatically generated map entry type for the
   * maps field.
   *
   * For maps fields:
   *     map<KeyType, ValueType> map_field = 1;
   * The parsed descriptor looks like:
   *     message MapFieldEntry {
   *         option map_entry = true;
   *         optional KeyType key = 1;
   *         optional ValueType value = 2;
   *     }
   *     repeated MapFieldEntry map_field = 1;
   *
   * Implementations may choose not to generate the map_entry=true message, but
   * use a native map in the target language to hold the keys and values.
   * The reflection APIs in such implementations still need to work as
   * if the field is a repeated message field.
   *
   * NOTE: Do not set the option in .proto files. Always use the maps syntax
   * instead. The option should only be implicitly set by the proto compiler
   * parser.
   */
  "mapEntry"?: boolean;
  /**
   * Enable the legacy handling of JSON field name conflicts.  This lowercases
   * and strips underscored from the fields before comparison in proto3 only.
   * The new behavior takes `json_name` into account and applies to proto2 as
   * well.
   *
   * This should only be used as a temporary measure against broken builds due
   * to the change in behavior for JSON field name conflicts.
   *
   * TODO This is legacy behavior we plan to remove once downstream
   * teams have had time to migrate.
   */
  "deprecatedLegacyJsonFieldConflicts"?: boolean;
  /**
   * Any features defined in the specific edition.
   * WARNING: This field should only be used by protobuf plugins or special
   * cases like the proto compiler. Other uses are discouraged and
   * developers should rely on the protoreflect APIs for their client language.
   */
  "features"?: _wkt_google_protobuf_FeatureSet;
  /**
   * The parser stores options it doesn't recognize here. See above.
   */
  "uninterpretedOption": _wkt_google_protobuf_UninterpretedOption[];
}
/**
 * Describes a method of a service.
 */
interface _wkt_google_protobuf_MethodDescriptorProto {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.MethodDescriptorProto">;
  "name"?: string;
  /**
   * Input and output type names.  These are resolved in the same way as
   * FieldDescriptorProto.type_name, but must refer to a message type.
   */
  "inputType"?: string;
  "outputType"?: string;
  "options"?: _wkt_google_protobuf_MethodOptions;
  /**
   * Identifies if client streams multiple client messages
   */
  "clientStreaming"?: boolean;
  /**
   * Identifies if server streams multiple server messages
   */
  "serverStreaming"?: boolean;
}
interface _wkt_google_protobuf_MethodOptions {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.MethodOptions">;
  /**
   * Note:  Field numbers 1 through 32 are reserved for Google's internal RPC
   *   framework.  We apologize for hoarding these numbers to ourselves, but
   *   we were already using them long before we decided to release Protocol
   *   Buffers.
   *
   * Is this method deprecated?
   * Depending on the target platform, this can emit Deprecated annotations
   * for the method, or it will be completely ignored; in the very least,
   * this is a formalization for deprecating methods.
   */
  "deprecated"?: boolean;
  "idempotencyLevel"?: _wkt_google_protobuf_MethodOptions_IdempotencyLevel;
  /**
   * Any features defined in the specific edition.
   * WARNING: This field should only be used by protobuf plugins or special
   * cases like the proto compiler. Other uses are discouraged and
   * developers should rely on the protoreflect APIs for their client language.
   */
  "features"?: _wkt_google_protobuf_FeatureSet;
  /**
   * The parser stores options it doesn't recognize here. See above.
   */
  "uninterpretedOption": _wkt_google_protobuf_UninterpretedOption[];
}
/**
 * Describes a oneof.
 */
interface _wkt_google_protobuf_OneofDescriptorProto {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.OneofDescriptorProto">;
  "name"?: string;
  "options"?: _wkt_google_protobuf_OneofOptions;
}
interface _wkt_google_protobuf_OneofOptions {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.OneofOptions">;
  /**
   * Any features defined in the specific edition.
   * WARNING: This field should only be used by protobuf plugins or special
   * cases like the proto compiler. Other uses are discouraged and
   * developers should rely on the protoreflect APIs for their client language.
   */
  "features"?: _wkt_google_protobuf_FeatureSet;
  /**
   * The parser stores options it doesn't recognize here. See above.
   */
  "uninterpretedOption": _wkt_google_protobuf_UninterpretedOption[];
}
/**
 * Describes a service.
 */
interface _wkt_google_protobuf_ServiceDescriptorProto {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.ServiceDescriptorProto">;
  "name"?: string;
  "method": _wkt_google_protobuf_MethodDescriptorProto[];
  "options"?: _wkt_google_protobuf_ServiceOptions;
}
interface _wkt_google_protobuf_ServiceOptions {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.ServiceOptions">;
  /**
   * Any features defined in the specific edition.
   * WARNING: This field should only be used by protobuf plugins or special
   * cases like the proto compiler. Other uses are discouraged and
   * developers should rely on the protoreflect APIs for their client language.
   */
  "features"?: _wkt_google_protobuf_FeatureSet;
  /**
   * Note:  Field numbers 1 through 32 are reserved for Google's internal RPC
   *   framework.  We apologize for hoarding these numbers to ourselves, but
   *   we were already using them long before we decided to release Protocol
   *   Buffers.
   *
   * Is this service deprecated?
   * Depending on the target platform, this can emit Deprecated annotations
   * for the service, or it will be completely ignored; in the very least,
   * this is a formalization for deprecating services.
   */
  "deprecated"?: boolean;
  /**
   * The parser stores options it doesn't recognize here. See above.
   */
  "uninterpretedOption": _wkt_google_protobuf_UninterpretedOption[];
}
/**
 * ===================================================================
 * Optional source code info
 *
 * Encapsulates information about the original source file from which a
 * FileDescriptorProto was generated.
 */
interface _wkt_google_protobuf_SourceCodeInfo {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.SourceCodeInfo">;
  /**
   * A Location identifies a piece of source code in a .proto file which
   * corresponds to a particular definition.  This information is intended
   * to be useful to IDEs, code indexers, documentation generators, and similar
   * tools.
   *
   * For example, say we have a file like:
   *   message Foo {
   *     optional string foo = 1;
   *   }
   * Let's look at just the field definition:
   *   optional string foo = 1;
   *   ^       ^^     ^^  ^  ^^^
   *   a       bc     de  f  ghi
   * We have the following locations:
   *   span   path               represents
   *   [a,i)  [ 4, 0, 2, 0 ]     The whole field definition.
   *   [a,b)  [ 4, 0, 2, 0, 4 ]  The label (optional).
   *   [c,d)  [ 4, 0, 2, 0, 5 ]  The type (string).
   *   [e,f)  [ 4, 0, 2, 0, 1 ]  The name (foo).
   *   [g,h)  [ 4, 0, 2, 0, 3 ]  The number (1).
   *
   * Notes:
   * - A location may refer to a repeated field itself (i.e. not to any
   *   particular index within it).  This is used whenever a set of elements are
   *   logically enclosed in a single code segment.  For example, an entire
   *   extend block (possibly containing multiple extension definitions) will
   *   have an outer location whose path refers to the "extensions" repeated
   *   field without an index.
   * - Multiple locations may have the same path.  This happens when a single
   *   logical declaration is spread out across multiple places.  The most
   *   obvious example is the "extend" block again -- there may be multiple
   *   extend blocks in the same scope, each of which will have the same path.
   * - A location's span is not always a subset of its parent's span.  For
   *   example, the "extendee" of an extension declaration appears at the
   *   beginning of the "extend" block and is shared by all extensions within
   *   the block.
   * - Just because a location's span is a subset of some other location's span
   *   does not mean that it is a descendant.  For example, a "group" defines
   *   both a type and a field in a single declaration.  Thus, the locations
   *   corresponding to the type and field and their components will overlap.
   * - Code which tries to interpret locations should probably be designed to
   *   ignore those that it doesn't understand, as more types of locations could
   *   be recorded in the future.
   */
  "location": _wkt_google_protobuf_SourceCodeInfo_Location[];
}
interface _wkt_google_protobuf_SourceCodeInfo_Location {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.SourceCodeInfo.Location">;
  /**
   * Identifies which part of the FileDescriptorProto was defined at this
   * location.
   *
   * Each element is a field number or an index.  They form a path from
   * the root FileDescriptorProto to the place where the definition appears.
   * For example, this path:
   *   [ 4, 3, 2, 7, 1 ]
   * refers to:
   *   file.message_type(3)  // 4, 3
   *       .field(7)         // 2, 7
   *       .name()           // 1
   * This is because FileDescriptorProto.message_type has field number 4:
   *   repeated DescriptorProto message_type = 4;
   * and DescriptorProto.field has field number 2:
   *   repeated FieldDescriptorProto field = 2;
   * and FieldDescriptorProto.name has field number 1:
   *   optional string name = 1;
   *
   * Thus, the above path gives the location of a field name.  If we removed
   * the last element:
   *   [ 4, 3, 2, 7 ]
   * this path refers to the whole field declaration (from the beginning
   * of the label to the terminating semicolon).
   *
   * For options, the path refers to the interpreted option in the descriptor.
   * E.g., for a custom option `(my_opt) = "foo"` on a message using extension
   * number 10101, the path is:
   *   [ 4, 3, 7, 10101 ]
   * refers to:
   *   file.message_type(3)     // 4, 3
   *       .options()           // 7
   *       .my_opt()            // 10101
   *
   * Option parts, e.g. name and value are also appended using field numbers
   * from `UninterpretedOption`, which deviates from the actual
   * FileDescriptorProto path and uses negative values.
   * E.g., for `(my_opt) = "foo"` the name `(my_opt)` is:
   *   [ 4, 3, 7, 10101, -2 ]
   * where -2 is negative of `UninterpretedOption.name`.
   * The value "foo" is:
   *   [ 4, 3, 7, 10101, -7 ]
   * where -7 is the negative of `UninterpretedOption.string_value`.
   *
   * For complex options (e.g., "(my_opt) = {a: 100}"), the path
   * will include -UninterpretedOption.aggregate_value (field number -8) as a
   * marker for each level of nesting.
   *
   * For example, given:
   *   option (my_opt) = {a: 100};
   *
   * The path for the `a` identifier would look like:
   *   [ 4, 3, 7, 10101, -8, 1, -2 ]
   *
   * And for the value 100:
   *   [ 4, 3, 7, 10101, -8, 1, -4 ]
   *
   * Where:
   *   -8: UninterpretedOption.aggregate_value marker
   *    1: The field number of "a" inside "my_opt"
   *   -2: UninterpretedOption.name
   *   -4: UninterpretedOption.positive_int_value
   *
   * We use negative values for UninterpretedOption due to keep it backward
   * compatible with pre-existing undocumented behavior where options using
   * dot-notation (e.g. `(my_opt).a = 100`) also produce a path like
   * [ 4, 3, 7, 10101, 1] that spans the entire option.
   */
  "path": number[];
  /**
   * Always has exactly three or four elements: start line, start column,
   * end line (optional, otherwise assumed same as start line), end column.
   * These are packed into a single field for efficiency.  Note that line
   * and column numbers are zero-based -- typically you will want to add
   * 1 to each before displaying to a user.
   */
  "span": number[];
  /**
   * If this SourceCodeInfo represents a complete declaration, these are any
   * comments appearing before and after the declaration which appear to be
   * attached to the declaration.
   *
   * A series of line comments appearing on consecutive lines, with no other
   * tokens appearing on those lines, will be treated as a single comment.
   *
   * leading_detached_comments will keep paragraphs of comments that appear
   * before (but not connected to) the current element. Each paragraph,
   * separated by empty lines, will be one comment element in the repeated
   * field.
   *
   * Only the comment content is provided; comment markers (e.g. //) are
   * stripped out.  For block comments, leading whitespace and an asterisk
   * will be stripped from the beginning of each line other than the first.
   * Newlines are included in the output.
   *
   * Examples:
   *
   *   optional int32 foo = 1;  // Comment attached to foo.
   *   // Comment attached to bar.
   *   optional int32 bar = 2;
   *
   *   optional string baz = 3;
   *   // Comment attached to baz.
   *   // Another line attached to baz.
   *
   *   // Comment attached to moo.
   *   //
   *   // Another line attached to moo.
   *   optional double moo = 4;
   *
   *   // Detached comment for corge. This is not leading or trailing comments
   *   // to moo or corge because there are blank lines separating it from
   *   // both.
   *
   *   // Detached comment for corge paragraph 2.
   *
   *   optional string corge = 5;
   *   /* Block comment attached
   *    * to corge.  Leading asterisks
   *    * will be removed. *\/
   *   /* Block comment attached to
   *    * grault. *\/
   *   optional int32 grault = 6;
   *
   *   // ignored detached comments.
   */
  "leadingComments"?: string;
  "trailingComments"?: string;
  "leadingDetachedComments": string[];
}
/**
 * A Timestamp represents a point in time independent of any time zone or local
 * calendar, encoded as a count of seconds and fractions of seconds at
 * nanosecond resolution. The count is relative to an epoch at UTC midnight on
 * January 1, 1970, in the proleptic Gregorian calendar which extends the
 * Gregorian calendar backwards to year one.
 *
 * All minutes are 60 seconds long. Leap seconds are "smeared" so that no leap
 * second table is needed for interpretation, using a [24-hour linear
 * smear](https://developers.google.com/time/smear).
 *
 * The range is from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59.999999999Z. By
 * restricting to that range, we ensure that we can convert to and from [RFC
 * 3339](https://www.ietf.org/rfc/rfc3339.txt) date strings.
 *
 * # Examples
 *
 * Example 1: Compute Timestamp from POSIX `time()`.
 *
 *     Timestamp timestamp;
 *     timestamp.set_seconds(time(NULL));
 *     timestamp.set_nanos(0);
 *
 * Example 2: Compute Timestamp from POSIX `gettimeofday()`.
 *
 *     struct timeval tv;
 *     gettimeofday(&tv, NULL);
 *
 *     Timestamp timestamp;
 *     timestamp.set_seconds(tv.tv_sec);
 *     timestamp.set_nanos(tv.tv_usec * 1000);
 *
 * Example 3: Compute Timestamp from Win32 `GetSystemTimeAsFileTime()`.
 *
 *     FILETIME ft;
 *     GetSystemTimeAsFileTime(&ft);
 *     UINT64 ticks = (((UINT64)ft.dwHighDateTime) << 32) | ft.dwLowDateTime;
 *
 *     // A Windows tick is 100 nanoseconds. Windows epoch 1601-01-01T00:00:00Z
 *     // is 11644473600 seconds before Unix epoch 1970-01-01T00:00:00Z.
 *     Timestamp timestamp;
 *     timestamp.set_seconds((INT64) ((ticks / 10000000) - 11644473600LL));
 *     timestamp.set_nanos((INT32) ((ticks % 10000000) * 100));
 *
 * Example 4: Compute Timestamp from Java `System.currentTimeMillis()`.
 *
 *     long millis = System.currentTimeMillis();
 *
 *     Timestamp timestamp = Timestamp.newBuilder().setSeconds(millis / 1000)
 *         .setNanos((int) ((millis % 1000) * 1000000)).build();
 *
 * Example 5: Compute Timestamp from Java `Instant.now()`.
 *
 *     Instant now = Instant.now();
 *
 *     Timestamp timestamp =
 *         Timestamp.newBuilder().setSeconds(now.getEpochSecond())
 *             .setNanos(now.getNano()).build();
 *
 * Example 6: Compute Timestamp from current time in Python.
 *
 *     timestamp = Timestamp()
 *     timestamp.GetCurrentTime()
 *
 * # JSON Mapping
 *
 * In JSON format, the Timestamp type is encoded as a string in the
 * [RFC 3339](https://www.ietf.org/rfc/rfc3339.txt) format. That is, the
 * format is "{year}-{month}-{day}T{hour}:{min}:{sec}[.{frac_sec}]Z"
 * where {year} is always expressed using four digits while {month}, {day},
 * {hour}, {min}, and {sec} are zero-padded to two digits each. The fractional
 * seconds, which can go up to 9 digits (i.e. up to 1 nanosecond resolution),
 * are optional. The "Z" suffix indicates the timezone ("UTC"); the timezone
 * is required. A ProtoJSON serializer should always use UTC (as indicated by
 * "Z") when printing the Timestamp type and a ProtoJSON parser should be
 * able to accept both UTC and other timezones (as indicated by an offset).
 *
 * For example, "2017-01-15T01:30:15.01Z" encodes 15.01 seconds past
 * 01:30 UTC on January 15, 2017.
 *
 * In JavaScript, one can convert a Date object to this format using the
 * standard
 * [toISOString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString)
 * method. In Python, a standard `datetime.datetime` object can be converted
 * to this format using
 * [`strftime`](https://docs.python.org/2/library/time.html#time.strftime) with
 * the time format spec '%Y-%m-%dT%H:%M:%S.%fZ'. Likewise, in Java, one can use
 * the Joda Time's [`ISODateTimeFormat.dateTime()`](
 * http://joda-time.sourceforge.net/apidocs/org/joda/time/format/ISODateTimeFormat.html#dateTime()
 * ) to obtain a formatter capable of generating timestamps in this format.
 */
interface _wkt_google_protobuf_Timestamp {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.Timestamp">;
  /**
   * Represents seconds of UTC time since Unix epoch 1970-01-01T00:00:00Z. Must
   * be between -62135596800 and 253402300799 inclusive (which corresponds to
   * 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z).
   */
  "seconds": bigint;
  /**
   * Non-negative fractions of a second at nanosecond resolution. This field is
   * the nanosecond portion of the duration, not an alternative to seconds.
   * Negative second values with fractions must still have non-negative nanos
   * values that count forward in time. Must be between 0 and 999,999,999
   * inclusive.
   */
  "nanos": number;
}
/**
 * A message representing a option the parser does not recognize. This only
 * appears in options protos created by the compiler::Parser class.
 * DescriptorPool resolves these when building Descriptor objects. Therefore,
 * options protos in descriptor objects (e.g. returned by Descriptor::options(),
 * or produced by Descriptor::CopyTo()) will never have UninterpretedOptions
 * in them.
 */
interface _wkt_google_protobuf_UninterpretedOption {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.UninterpretedOption">;
  "name": _wkt_google_protobuf_UninterpretedOption_NamePart[];
  /**
   * The value of the uninterpreted option, in whatever type the tokenizer
   * identified it as during parsing. Exactly one of these should be set.
   */
  "identifierValue"?: string;
  "positiveIntValue"?: bigint;
  "negativeIntValue"?: bigint;
  "doubleValue"?: number;
  "stringValue"?: Uint8Array;
  "aggregateValue"?: string;
}
/**
 * The name of the uninterpreted option.  Each string represents a segment in
 * a dot-separated name.  is_extension is true iff a segment represents an
 * extension (denoted with parentheses in options specs in .proto files).
 * E.g.,{ ["foo", false], ["bar.baz", true], ["moo", false] } represents
 * "foo.(bar.baz).moo".
 */
interface _wkt_google_protobuf_UninterpretedOption_NamePart {
  $extensions?: $$protobuf_runtime.ExtensionSet<"google.protobuf.UninterpretedOption.NamePart">;
  "namePart": string;
  "isExtension": boolean;
}
/**
 * Describes what type of descriptor is defined.
 */
export const FlightDescriptor_DescriptorType = {
  /**
   * Protobuf pattern, not used.
   */
  "UNKNOWN": 0,
  /**
   * A named path that identifies a dataset. A path is composed of a string
   * or list of strings describing a particular dataset. This is conceptually
   *  similar to a path inside a filesystem.
   */
  "PATH": 1,
  /**
   * An opaque command to generate a dataset.
   */
  "CMD": 2,
} as const;
/**
 * Describes what type of descriptor is defined.
 */
export type FlightDescriptor_DescriptorType = 0 | 1 | 2 | (number & {});
/**
 * The result of a cancel operation.
 *
 * This is used by CancelFlightInfoResult.status.
 */
export const CancelStatus = {
  /**
   * The cancellation status is unknown. Servers should avoid using
   * this value (send a NOT_FOUND error if the requested query is
   * not known). Clients can retry the request.
   */
  "CANCEL_STATUS_UNSPECIFIED": 0,
  /**
   * The cancellation request is complete. Subsequent requests with
   * the same payload may return CANCELLED or a NOT_FOUND error.
   */
  "CANCEL_STATUS_CANCELLED": 1,
  /**
   * The cancellation request is in progress. The client may retry
   * the cancellation request.
   */
  "CANCEL_STATUS_CANCELLING": 2,
  /**
   * The query is not cancellable. The client should not retry the
   * cancellation request.
   */
  "CANCEL_STATUS_NOT_CANCELLABLE": 3,
} as const;
/**
 * The result of a cancel operation.
 *
 * This is used by CancelFlightInfoResult.status.
 */
export type CancelStatus = 0 | 1 | 2 | 3 | (number & {});
export const SetSessionOptionsResult_ErrorValue = {
  /**
   * Protobuf deserialization fallback value: The status is unknown or unrecognized.
   * Servers should avoid using this value. The request may be retried by the client.
   */
  "UNSPECIFIED": 0,
  /**
   * The given session option name is invalid.
   */
  "INVALID_NAME": 1,
  /**
   * The session option value or type is invalid.
   */
  "INVALID_VALUE": 2,
  /**
   * The session option cannot be set.
   */
  "ERROR": 3,
} as const;
export type SetSessionOptionsResult_ErrorValue = 0 | 1 | 2 | 3 | (number & {});
export const CloseSessionResult_Status = {
  /**
   * Protobuf deserialization fallback value: The session close status is unknown or
   * not recognized. Servers should avoid using this value (send a NOT_FOUND error if
   * the requested session is not known or expired). Clients can retry the request.
   */
  "UNSPECIFIED": 0,
  /**
   * The session close request is complete. Subsequent requests with
   * the same session produce a NOT_FOUND error.
   */
  "CLOSED": 1,
  /**
   * The session close request is in progress. The client may retry
   * the close request.
   */
  "CLOSING": 2,
  /**
   * The session is not closeable. The client should not retry the
   * close request.
   */
  "NOT_CLOSEABLE": 3,
} as const;
export type CloseSessionResult_Status = 0 | 1 | 2 | 3 | (number & {});
/**
 * The request that a client provides to a server on handshake.
 */
export interface HandshakeRequest {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.HandshakeRequest">;
  /**
   * A defined protocol version
   */
  "protocolVersion": bigint;
  /**
   * Arbitrary auth/handshake info.
   */
  "payload": Uint8Array;
}
/**
 * The request that a client provides to a server on handshake.
 */
export const HandshakeRequest = {
  create(initial: Partial<HandshakeRequest> = {}): HandshakeRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.HandshakeRequest"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.HandshakeRequest", initial as unknown as { [key: string]: unknown });
    return value as unknown as HandshakeRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.HandshakeRequest"> };
  },
  encode(value: HandshakeRequest): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.HandshakeRequest", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): HandshakeRequest {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.HandshakeRequest", bytes) as unknown as HandshakeRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.HandshakeRequest"> };
  },
  toJson(value: HandshakeRequest, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.HandshakeRequest", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): HandshakeRequest {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.HandshakeRequest", value, options);
    return message as unknown as HandshakeRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.HandshakeRequest"> };
  },
} as const;
export interface HandshakeResponse {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.HandshakeResponse">;
  /**
   * A defined protocol version
   */
  "protocolVersion": bigint;
  /**
   * Arbitrary auth/handshake info.
   */
  "payload": Uint8Array;
}
export const HandshakeResponse = {
  create(initial: Partial<HandshakeResponse> = {}): HandshakeResponse & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.HandshakeResponse"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.HandshakeResponse", initial as unknown as { [key: string]: unknown });
    return value as unknown as HandshakeResponse & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.HandshakeResponse"> };
  },
  encode(value: HandshakeResponse): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.HandshakeResponse", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): HandshakeResponse {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.HandshakeResponse", bytes) as unknown as HandshakeResponse & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.HandshakeResponse"> };
  },
  toJson(value: HandshakeResponse, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.HandshakeResponse", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): HandshakeResponse {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.HandshakeResponse", value, options);
    return message as unknown as HandshakeResponse & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.HandshakeResponse"> };
  },
} as const;
/**
 * A message for doing simple auth.
 */
export interface BasicAuth {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.BasicAuth">;
  "username": string;
  "password": string;
}
/**
 * A message for doing simple auth.
 */
export const BasicAuth = {
  create(initial: Partial<BasicAuth> = {}): BasicAuth & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.BasicAuth"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.BasicAuth", initial as unknown as { [key: string]: unknown });
    return value as unknown as BasicAuth & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.BasicAuth"> };
  },
  encode(value: BasicAuth): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.BasicAuth", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): BasicAuth {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.BasicAuth", bytes) as unknown as BasicAuth & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.BasicAuth"> };
  },
  toJson(value: BasicAuth, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.BasicAuth", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): BasicAuth {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.BasicAuth", value, options);
    return message as unknown as BasicAuth & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.BasicAuth"> };
  },
} as const;
export interface Empty {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Empty">;
}
export const Empty = {
  create(initial: Partial<Empty> = {}): Empty & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Empty"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Empty", initial as unknown as { [key: string]: unknown });
    return value as unknown as Empty & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Empty"> };
  },
  encode(value: Empty): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Empty", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): Empty {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Empty", bytes) as unknown as Empty & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Empty"> };
  },
  toJson(value: Empty, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Empty", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): Empty {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Empty", value, options);
    return message as unknown as Empty & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Empty"> };
  },
} as const;
/**
 * Describes an available action, including both the name used for execution
 * along with a short description of the purpose of the action.
 */
export interface ActionType {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.ActionType">;
  "type": string;
  "description": string;
}
/**
 * Describes an available action, including both the name used for execution
 * along with a short description of the purpose of the action.
 */
export const ActionType = {
  create(initial: Partial<ActionType> = {}): ActionType & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.ActionType"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.ActionType", initial as unknown as { [key: string]: unknown });
    return value as unknown as ActionType & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.ActionType"> };
  },
  encode(value: ActionType): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.ActionType", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): ActionType {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.ActionType", bytes) as unknown as ActionType & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.ActionType"> };
  },
  toJson(value: ActionType, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.ActionType", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): ActionType {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.ActionType", value, options);
    return message as unknown as ActionType & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.ActionType"> };
  },
} as const;
/**
 * A service specific expression that can be used to return a limited set
 * of available Arrow Flight streams.
 */
export interface Criteria {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Criteria">;
  "expression": Uint8Array;
}
/**
 * A service specific expression that can be used to return a limited set
 * of available Arrow Flight streams.
 */
export const Criteria = {
  create(initial: Partial<Criteria> = {}): Criteria & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Criteria"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Criteria", initial as unknown as { [key: string]: unknown });
    return value as unknown as Criteria & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Criteria"> };
  },
  encode(value: Criteria): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Criteria", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): Criteria {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Criteria", bytes) as unknown as Criteria & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Criteria"> };
  },
  toJson(value: Criteria, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Criteria", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): Criteria {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Criteria", value, options);
    return message as unknown as Criteria & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Criteria"> };
  },
} as const;
/**
 * An opaque action specific for the service.
 */
export interface Action {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Action">;
  "type": string;
  "body": Uint8Array;
}
/**
 * An opaque action specific for the service.
 */
export const Action = {
  create(initial: Partial<Action> = {}): Action & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Action"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Action", initial as unknown as { [key: string]: unknown });
    return value as unknown as Action & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Action"> };
  },
  encode(value: Action): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Action", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): Action {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Action", bytes) as unknown as Action & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Action"> };
  },
  toJson(value: Action, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Action", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): Action {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Action", value, options);
    return message as unknown as Action & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Action"> };
  },
} as const;
/**
 * An opaque result returned after executing an action.
 */
export interface Result {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Result">;
  "body": Uint8Array;
}
/**
 * An opaque result returned after executing an action.
 */
export const Result = {
  create(initial: Partial<Result> = {}): Result & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Result"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Result", initial as unknown as { [key: string]: unknown });
    return value as unknown as Result & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Result"> };
  },
  encode(value: Result): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Result", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): Result {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Result", bytes) as unknown as Result & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Result"> };
  },
  toJson(value: Result, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Result", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): Result {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Result", value, options);
    return message as unknown as Result & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Result"> };
  },
} as const;
/**
 * Wrap the result of a getSchema call
 */
export interface SchemaResult {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SchemaResult">;
  /**
   * The schema of the dataset in its IPC form:
   *   4 bytes - an optional IPC_CONTINUATION_TOKEN prefix
   *   4 bytes - the byte length of the payload
   *   a flatbuffer Message whose header is the Schema
   */
  "schema": Uint8Array;
}
/**
 * Wrap the result of a getSchema call
 */
export const SchemaResult = {
  create(initial: Partial<SchemaResult> = {}): SchemaResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SchemaResult"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SchemaResult", initial as unknown as { [key: string]: unknown });
    return value as unknown as SchemaResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SchemaResult"> };
  },
  encode(value: SchemaResult): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SchemaResult", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): SchemaResult {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SchemaResult", bytes) as unknown as SchemaResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SchemaResult"> };
  },
  toJson(value: SchemaResult, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SchemaResult", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): SchemaResult {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SchemaResult", value, options);
    return message as unknown as SchemaResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SchemaResult"> };
  },
} as const;
/**
 * The name or tag for a Flight. May be used as a way to retrieve or generate
 * a flight or be used to expose a set of previously defined flights.
 */
export interface FlightDescriptor {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightDescriptor">;
  "type": FlightDescriptor_DescriptorType;
  /**
   * Opaque value used to express a command. Should only be defined when
   * type = CMD.
   */
  "cmd": Uint8Array;
  /**
   * List of strings identifying a particular dataset. Should only be defined
   * when type = PATH.
   */
  "path": string[];
}
/**
 * The name or tag for a Flight. May be used as a way to retrieve or generate
 * a flight or be used to expose a set of previously defined flights.
 */
export const FlightDescriptor = {
  create(initial: Partial<FlightDescriptor> = {}): FlightDescriptor & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightDescriptor"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightDescriptor", initial as unknown as { [key: string]: unknown });
    return value as unknown as FlightDescriptor & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightDescriptor"> };
  },
  encode(value: FlightDescriptor): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightDescriptor", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): FlightDescriptor {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightDescriptor", bytes) as unknown as FlightDescriptor & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightDescriptor"> };
  },
  toJson(value: FlightDescriptor, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightDescriptor", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): FlightDescriptor {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightDescriptor", value, options);
    return message as unknown as FlightDescriptor & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightDescriptor"> };
  },
} as const;
/**
 * The access coordinates for retrieval of a dataset. With a FlightInfo, a
 * consumer is able to determine how to retrieve a dataset.
 */
export interface FlightInfo {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightInfo">;
  /**
   * The schema of the dataset in its IPC form:
   *   4 bytes - an optional IPC_CONTINUATION_TOKEN prefix
   *   4 bytes - the byte length of the payload
   *   a flatbuffer Message whose header is the Schema
   */
  "schema": Uint8Array;
  /**
   * The descriptor associated with this info.
   */
  "flightDescriptor"?: FlightDescriptor;
  /**
   * A list of endpoints associated with the flight. To consume the
   * whole flight, all endpoints (and hence all Tickets) must be
   * consumed. Endpoints can be consumed in any order.
   *
   * In other words, an application can use multiple endpoints to
   * represent partitioned data.
   *
   * If the returned data has an ordering, an application can use
   * "FlightInfo.ordered = true" or should return all data in a
   * single endpoint. Otherwise, there is no ordering defined on
   * endpoints or the data within.
   *
   * A client can read ordered data by reading data from returned
   * endpoints, in order, from front to back.
   *
   * Note that a client may ignore "FlightInfo.ordered = true". If an
   * ordering is important for an application, an application must
   * choose one of them:
   *
   * * An application requires that all clients must read data in
   *   returned endpoints order.
   * * An application must return all data in a single endpoint.
   */
  "endpoint": FlightEndpoint[];
  /**
   * Set these to -1 if unknown.
   */
  "totalRecords": bigint;
  "totalBytes": bigint;
  /**
   * FlightEndpoints are in the same order as the data.
   */
  "ordered": boolean;
  /**
   * Application-defined metadata.
   *
   * There is no inherent or required relationship between this
   * and the app_metadata fields in the FlightEndpoints or resulting
   * FlightData messages. Since this metadata is application-defined,
   * a given application could define there to be a relationship,
   * but there is none required by the spec.
   */
  "appMetadata": Uint8Array;
}
/**
 * The access coordinates for retrieval of a dataset. With a FlightInfo, a
 * consumer is able to determine how to retrieve a dataset.
 */
export const FlightInfo = {
  create(initial: Partial<FlightInfo> = {}): FlightInfo & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightInfo"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightInfo", initial as unknown as { [key: string]: unknown });
    return value as unknown as FlightInfo & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightInfo"> };
  },
  encode(value: FlightInfo): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightInfo", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): FlightInfo {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightInfo", bytes) as unknown as FlightInfo & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightInfo"> };
  },
  toJson(value: FlightInfo, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightInfo", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): FlightInfo {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightInfo", value, options);
    return message as unknown as FlightInfo & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightInfo"> };
  },
  getFlightDescriptor(value: FlightInfo): FlightDescriptor {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightInfo", value as unknown as { [key: string]: unknown }, "flight_descriptor") as FlightDescriptor;
  },
  hasFlightDescriptor(value: FlightInfo): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightInfo", value as unknown as { [key: string]: unknown }, "flight_descriptor");
  },
  clearFlightDescriptor(value: FlightInfo): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightInfo", value as unknown as { [key: string]: unknown }, "flight_descriptor");
  },
} as const;
/**
 * The information to process a long-running query.
 */
export interface PollInfo {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.PollInfo">;
  /**
   * The currently available results.
   *
   * If "flight_descriptor" is not specified, the query is complete
   * and "info" specifies all results. Otherwise, "info" contains
   * partial query results.
   *
   * Note that each PollInfo response contains a complete
   * FlightInfo (not just the delta between the previous and current
   * FlightInfo).
   *
   * Subsequent PollInfo responses may only append new endpoints to
   * info.
   *
   * Clients can begin fetching results via DoGet(Ticket) with the
   * ticket in the info before the query is
   * completed. FlightInfo.ordered is also valid.
   */
  "info"?: FlightInfo;
  /**
   * The descriptor the client should use on the next try.
   * If unset, the query is complete.
   */
  "flightDescriptor"?: FlightDescriptor;
  /**
   * Query progress. If known, must be in [0.0, 1.0] but need not be
   * monotonic or nondecreasing. If unknown, do not set.
   */
  "progress"?: number;
  /**
   * Expiration time for this request. After this passes, the server
   * might not accept the retry descriptor anymore (and the query may
   * be cancelled). This may be updated on a call to PollFlightInfo.
   */
  "expirationTime"?: _wkt_google_protobuf_Timestamp;
}
/**
 * The information to process a long-running query.
 */
export const PollInfo = {
  create(initial: Partial<PollInfo> = {}): PollInfo & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.PollInfo"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", initial as unknown as { [key: string]: unknown });
    return value as unknown as PollInfo & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.PollInfo"> };
  },
  encode(value: PollInfo): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): PollInfo {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", bytes) as unknown as PollInfo & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.PollInfo"> };
  },
  toJson(value: PollInfo, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): PollInfo {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value, options);
    return message as unknown as PollInfo & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.PollInfo"> };
  },
  getInfo(value: PollInfo): FlightInfo {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "info") as FlightInfo;
  },
  hasInfo(value: PollInfo): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "info");
  },
  clearInfo(value: PollInfo): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "info");
  },
  getFlightDescriptor(value: PollInfo): FlightDescriptor {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "flight_descriptor") as FlightDescriptor;
  },
  hasFlightDescriptor(value: PollInfo): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "flight_descriptor");
  },
  clearFlightDescriptor(value: PollInfo): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "flight_descriptor");
  },
  getProgress(value: PollInfo): number {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "progress") as number;
  },
  hasProgress(value: PollInfo): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "progress");
  },
  clearProgress(value: PollInfo): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "progress");
  },
  getExpirationTime(value: PollInfo): _wkt_google_protobuf_Timestamp {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "expiration_time") as _wkt_google_protobuf_Timestamp;
  },
  hasExpirationTime(value: PollInfo): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "expiration_time");
  },
  clearExpirationTime(value: PollInfo): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PollInfo", value as unknown as { [key: string]: unknown }, "expiration_time");
  },
} as const;
/**
 * The request of the CancelFlightInfo action.
 *
 * The request should be stored in Action.body.
 */
export interface CancelFlightInfoRequest {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CancelFlightInfoRequest">;
  "info"?: FlightInfo;
}
/**
 * The request of the CancelFlightInfo action.
 *
 * The request should be stored in Action.body.
 */
export const CancelFlightInfoRequest = {
  create(initial: Partial<CancelFlightInfoRequest> = {}): CancelFlightInfoRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CancelFlightInfoRequest"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoRequest", initial as unknown as { [key: string]: unknown });
    return value as unknown as CancelFlightInfoRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CancelFlightInfoRequest"> };
  },
  encode(value: CancelFlightInfoRequest): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoRequest", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): CancelFlightInfoRequest {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoRequest", bytes) as unknown as CancelFlightInfoRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CancelFlightInfoRequest"> };
  },
  toJson(value: CancelFlightInfoRequest, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoRequest", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): CancelFlightInfoRequest {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoRequest", value, options);
    return message as unknown as CancelFlightInfoRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CancelFlightInfoRequest"> };
  },
  getInfo(value: CancelFlightInfoRequest): FlightInfo {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoRequest", value as unknown as { [key: string]: unknown }, "info") as FlightInfo;
  },
  hasInfo(value: CancelFlightInfoRequest): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoRequest", value as unknown as { [key: string]: unknown }, "info");
  },
  clearInfo(value: CancelFlightInfoRequest): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoRequest", value as unknown as { [key: string]: unknown }, "info");
  },
} as const;
/**
 * The result of the CancelFlightInfo action.
 *
 * The result should be stored in Result.body.
 */
export interface CancelFlightInfoResult {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CancelFlightInfoResult">;
  "status": CancelStatus;
}
/**
 * The result of the CancelFlightInfo action.
 *
 * The result should be stored in Result.body.
 */
export const CancelFlightInfoResult = {
  create(initial: Partial<CancelFlightInfoResult> = {}): CancelFlightInfoResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CancelFlightInfoResult"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoResult", initial as unknown as { [key: string]: unknown });
    return value as unknown as CancelFlightInfoResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CancelFlightInfoResult"> };
  },
  encode(value: CancelFlightInfoResult): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoResult", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): CancelFlightInfoResult {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoResult", bytes) as unknown as CancelFlightInfoResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CancelFlightInfoResult"> };
  },
  toJson(value: CancelFlightInfoResult, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoResult", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): CancelFlightInfoResult {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CancelFlightInfoResult", value, options);
    return message as unknown as CancelFlightInfoResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CancelFlightInfoResult"> };
  },
} as const;
/**
 * An opaque identifier that the service can use to retrieve a particular
 * portion of a stream.
 *
 * Tickets are meant to be single use. It is an error/application-defined
 * behavior to reuse a ticket.
 */
export interface Ticket {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Ticket">;
  "ticket": Uint8Array;
}
/**
 * An opaque identifier that the service can use to retrieve a particular
 * portion of a stream.
 *
 * Tickets are meant to be single use. It is an error/application-defined
 * behavior to reuse a ticket.
 */
export const Ticket = {
  create(initial: Partial<Ticket> = {}): Ticket & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Ticket"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Ticket", initial as unknown as { [key: string]: unknown });
    return value as unknown as Ticket & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Ticket"> };
  },
  encode(value: Ticket): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Ticket", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): Ticket {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Ticket", bytes) as unknown as Ticket & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Ticket"> };
  },
  toJson(value: Ticket, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Ticket", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): Ticket {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Ticket", value, options);
    return message as unknown as Ticket & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Ticket"> };
  },
} as const;
/**
 * A location to retrieve a particular stream from. This URI should be one of
 * the following:
 *  - An empty string or the string 'arrow-flight-reuse-connection://?':
 *    indicating that the ticket can be redeemed on the service where the
 *    ticket was generated via a DoGet request.
 *  - A valid grpc URI (grpc://, grpc+tls://, grpc+unix://, etc.):
 *    indicating that the ticket can be redeemed on the service at the given
 *    URI via a DoGet request.
 *  - A valid HTTP URI (http://, https://, etc.):
 *    indicating that the client should perform a GET request against the
 *    given URI to retrieve the stream. The ticket should be empty
 *    in this case and should be ignored by the client. Cloud object storage
 *    can be utilized by presigned URLs or mediating the auth separately and
 *    returning the full URL (e.g. https://amzn-s3-demo-bucket.s3.us-west-2.amazonaws.com/...).
 *
 * We allow non-Flight URIs for the purpose of allowing Flight services to indicate that
 * results can be downloaded in formats other than Arrow (such as Parquet) or to allow
 * direct fetching of results from a URI to reduce excess copying and data movement.
 * In these cases, the following conventions should be followed by servers and clients:
 *
 *  - Unless otherwise specified by the 'Content-Type' header of the response,
 *    a client should assume the response is using the Arrow IPC Streaming format.
 *    Usage of an IANA media type like 'application/octet-stream' should be assumed to
 *    be using the Arrow IPC Streaming format.
 *  - The server may allow the client to choose a specific response format by
 *    specifying an 'Accept' header in the request, such as 'application/vnd.apache.parquet'
 *    or 'application/vnd.apache.arrow.stream'. If multiple types are requested and
 *    supported by the server, the choice of which to use is server-specific. If
 *    none of the requested content-types are supported, the server may respond with
 *    either 406 (Not Acceptable) or 415 (Unsupported Media Type), or successfully
 *    respond with a different format that it does support along with the correct
 *    'Content-Type' header.
 *
 * Note: new schemes may be proposed in the future to allow for more flexibility based
 * on community requests.
 */
export interface Location {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Location">;
  "uri": string;
}
/**
 * A location to retrieve a particular stream from. This URI should be one of
 * the following:
 *  - An empty string or the string 'arrow-flight-reuse-connection://?':
 *    indicating that the ticket can be redeemed on the service where the
 *    ticket was generated via a DoGet request.
 *  - A valid grpc URI (grpc://, grpc+tls://, grpc+unix://, etc.):
 *    indicating that the ticket can be redeemed on the service at the given
 *    URI via a DoGet request.
 *  - A valid HTTP URI (http://, https://, etc.):
 *    indicating that the client should perform a GET request against the
 *    given URI to retrieve the stream. The ticket should be empty
 *    in this case and should be ignored by the client. Cloud object storage
 *    can be utilized by presigned URLs or mediating the auth separately and
 *    returning the full URL (e.g. https://amzn-s3-demo-bucket.s3.us-west-2.amazonaws.com/...).
 *
 * We allow non-Flight URIs for the purpose of allowing Flight services to indicate that
 * results can be downloaded in formats other than Arrow (such as Parquet) or to allow
 * direct fetching of results from a URI to reduce excess copying and data movement.
 * In these cases, the following conventions should be followed by servers and clients:
 *
 *  - Unless otherwise specified by the 'Content-Type' header of the response,
 *    a client should assume the response is using the Arrow IPC Streaming format.
 *    Usage of an IANA media type like 'application/octet-stream' should be assumed to
 *    be using the Arrow IPC Streaming format.
 *  - The server may allow the client to choose a specific response format by
 *    specifying an 'Accept' header in the request, such as 'application/vnd.apache.parquet'
 *    or 'application/vnd.apache.arrow.stream'. If multiple types are requested and
 *    supported by the server, the choice of which to use is server-specific. If
 *    none of the requested content-types are supported, the server may respond with
 *    either 406 (Not Acceptable) or 415 (Unsupported Media Type), or successfully
 *    respond with a different format that it does support along with the correct
 *    'Content-Type' header.
 *
 * Note: new schemes may be proposed in the future to allow for more flexibility based
 * on community requests.
 */
export const Location = {
  create(initial: Partial<Location> = {}): Location & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Location"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Location", initial as unknown as { [key: string]: unknown });
    return value as unknown as Location & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Location"> };
  },
  encode(value: Location): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Location", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): Location {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Location", bytes) as unknown as Location & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Location"> };
  },
  toJson(value: Location, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Location", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): Location {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.Location", value, options);
    return message as unknown as Location & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.Location"> };
  },
} as const;
/**
 * A particular stream or split associated with a flight.
 */
export interface FlightEndpoint {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightEndpoint">;
  /**
   * Token used to retrieve this stream.
   */
  "ticket"?: Ticket;
  /**
   * A list of URIs where this ticket can be redeemed via DoGet().
   *
   * If the list is empty, the expectation is that the ticket can only
   * be redeemed on the current service where the ticket was
   * generated.
   *
   * If the list is not empty, the expectation is that the ticket can be
   * redeemed at any of the locations, and that the data returned will be
   * equivalent. In this case, the ticket may only be redeemed at one of the
   * given locations, and not (necessarily) on the current service. If one
   * of the given locations is "arrow-flight-reuse-connection://?", the
   * client may redeem the ticket on the service where the ticket was
   * generated (i.e., the same as above), in addition to the other
   * locations. (This URI was chosen to maximize compatibility, as 'scheme:'
   * or 'scheme://' are not accepted by Java's java.net.URI.)
   *
   * In other words, an application can use multiple locations to
   * represent redundant and/or load balanced services.
   */
  "location": Location[];
  /**
   * Expiration time of this stream. If present, clients may assume
   * they can retry DoGet requests. Otherwise, it is
   * application-defined whether DoGet requests may be retried.
   */
  "expirationTime"?: _wkt_google_protobuf_Timestamp;
  /**
   * Application-defined metadata.
   *
   * There is no inherent or required relationship between this
   * and the app_metadata fields in the FlightInfo or resulting
   * FlightData messages. Since this metadata is application-defined,
   * a given application could define there to be a relationship,
   * but there is none required by the spec.
   */
  "appMetadata": Uint8Array;
}
/**
 * A particular stream or split associated with a flight.
 */
export const FlightEndpoint = {
  create(initial: Partial<FlightEndpoint> = {}): FlightEndpoint & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightEndpoint"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightEndpoint", initial as unknown as { [key: string]: unknown });
    return value as unknown as FlightEndpoint & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightEndpoint"> };
  },
  encode(value: FlightEndpoint): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightEndpoint", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): FlightEndpoint {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightEndpoint", bytes) as unknown as FlightEndpoint & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightEndpoint"> };
  },
  toJson(value: FlightEndpoint, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightEndpoint", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): FlightEndpoint {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightEndpoint", value, options);
    return message as unknown as FlightEndpoint & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightEndpoint"> };
  },
  getTicket(value: FlightEndpoint): Ticket {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightEndpoint", value as unknown as { [key: string]: unknown }, "ticket") as Ticket;
  },
  hasTicket(value: FlightEndpoint): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightEndpoint", value as unknown as { [key: string]: unknown }, "ticket");
  },
  clearTicket(value: FlightEndpoint): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightEndpoint", value as unknown as { [key: string]: unknown }, "ticket");
  },
  getExpirationTime(value: FlightEndpoint): _wkt_google_protobuf_Timestamp {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightEndpoint", value as unknown as { [key: string]: unknown }, "expiration_time") as _wkt_google_protobuf_Timestamp;
  },
  hasExpirationTime(value: FlightEndpoint): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightEndpoint", value as unknown as { [key: string]: unknown }, "expiration_time");
  },
  clearExpirationTime(value: FlightEndpoint): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightEndpoint", value as unknown as { [key: string]: unknown }, "expiration_time");
  },
} as const;
/**
 * The request of the RenewFlightEndpoint action.
 *
 * The request should be stored in Action.body.
 */
export interface RenewFlightEndpointRequest {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.RenewFlightEndpointRequest">;
  "endpoint"?: FlightEndpoint;
}
/**
 * The request of the RenewFlightEndpoint action.
 *
 * The request should be stored in Action.body.
 */
export const RenewFlightEndpointRequest = {
  create(initial: Partial<RenewFlightEndpointRequest> = {}): RenewFlightEndpointRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.RenewFlightEndpointRequest"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.RenewFlightEndpointRequest", initial as unknown as { [key: string]: unknown });
    return value as unknown as RenewFlightEndpointRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.RenewFlightEndpointRequest"> };
  },
  encode(value: RenewFlightEndpointRequest): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.RenewFlightEndpointRequest", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): RenewFlightEndpointRequest {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.RenewFlightEndpointRequest", bytes) as unknown as RenewFlightEndpointRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.RenewFlightEndpointRequest"> };
  },
  toJson(value: RenewFlightEndpointRequest, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.RenewFlightEndpointRequest", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): RenewFlightEndpointRequest {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.RenewFlightEndpointRequest", value, options);
    return message as unknown as RenewFlightEndpointRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.RenewFlightEndpointRequest"> };
  },
  getEndpoint(value: RenewFlightEndpointRequest): FlightEndpoint {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.RenewFlightEndpointRequest", value as unknown as { [key: string]: unknown }, "endpoint") as FlightEndpoint;
  },
  hasEndpoint(value: RenewFlightEndpointRequest): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.RenewFlightEndpointRequest", value as unknown as { [key: string]: unknown }, "endpoint");
  },
  clearEndpoint(value: RenewFlightEndpointRequest): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.RenewFlightEndpointRequest", value as unknown as { [key: string]: unknown }, "endpoint");
  },
} as const;
/**
 * A batch of Arrow data as part of a stream of batches.
 */
export interface FlightData {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightData">;
  /**
   * The descriptor of the data. This is only relevant when a client is
   * starting a new DoPut stream.
   */
  "flightDescriptor"?: FlightDescriptor;
  /**
   * Header for message data as described in Message.fbs::Message.
   */
  "dataHeader": Uint8Array;
  /**
   * Application-defined metadata.
   */
  "appMetadata": Uint8Array;
  /**
   * The actual batch of Arrow data. Preferably handled with minimal-copies
   * coming last in the definition to help with sidecar patterns (it is
   * expected that some implementations will fetch this field off the wire
   * with specialized code to avoid extra memory copies).
   */
  "dataBody": Uint8Array;
}
/**
 * A batch of Arrow data as part of a stream of batches.
 */
export const FlightData = {
  create(initial: Partial<FlightData> = {}): FlightData & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightData"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightData", initial as unknown as { [key: string]: unknown });
    return value as unknown as FlightData & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightData"> };
  },
  encode(value: FlightData): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightData", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): FlightData {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightData", bytes) as unknown as FlightData & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightData"> };
  },
  toJson(value: FlightData, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightData", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): FlightData {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightData", value, options);
    return message as unknown as FlightData & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.FlightData"> };
  },
  getFlightDescriptor(value: FlightData): FlightDescriptor {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightData", value as unknown as { [key: string]: unknown }, "flight_descriptor") as FlightDescriptor;
  },
  hasFlightDescriptor(value: FlightData): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightData", value as unknown as { [key: string]: unknown }, "flight_descriptor");
  },
  clearFlightDescriptor(value: FlightData): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.FlightData", value as unknown as { [key: string]: unknown }, "flight_descriptor");
  },
} as const;
/**
 * The response message associated with the submission of a DoPut.
 */
export interface PutResult {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.PutResult">;
  "appMetadata": Uint8Array;
}
/**
 * The response message associated with the submission of a DoPut.
 */
export const PutResult = {
  create(initial: Partial<PutResult> = {}): PutResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.PutResult"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PutResult", initial as unknown as { [key: string]: unknown });
    return value as unknown as PutResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.PutResult"> };
  },
  encode(value: PutResult): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PutResult", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): PutResult {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PutResult", bytes) as unknown as PutResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.PutResult"> };
  },
  toJson(value: PutResult, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PutResult", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): PutResult {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.PutResult", value, options);
    return message as unknown as PutResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.PutResult"> };
  },
} as const;
export type SessionOptionValueOptionValueChoice = { case: "stringValue"; value: string } | { case: "boolValue"; value: boolean } | { case: "int64Value"; value: bigint } | { case: "doubleValue"; value: number } | { case: "stringListValue"; value: SessionOptionValue_StringListValue };
/**
 * EXPERIMENTAL: Union of possible value types for a Session Option to be set to.
 *
 * By convention, an attempt to set a valueless SessionOptionValue should
 * attempt to unset or clear the named option value on the server.
 */
export interface SessionOptionValue {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SessionOptionValue">;
  "optionValue"?: SessionOptionValueOptionValueChoice;
}
/**
 * EXPERIMENTAL: Union of possible value types for a Session Option to be set to.
 *
 * By convention, an attempt to set a valueless SessionOptionValue should
 * attempt to unset or clear the named option value on the server.
 */
export const SessionOptionValue = {
  create(initial: Partial<SessionOptionValue> = {}): SessionOptionValue & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SessionOptionValue"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", initial as unknown as { [key: string]: unknown });
    return value as unknown as SessionOptionValue & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SessionOptionValue"> };
  },
  encode(value: SessionOptionValue): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): SessionOptionValue {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", bytes) as unknown as SessionOptionValue & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SessionOptionValue"> };
  },
  toJson(value: SessionOptionValue, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): SessionOptionValue {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value, options);
    return message as unknown as SessionOptionValue & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SessionOptionValue"> };
  },
  getStringValue(value: SessionOptionValue): string {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "string_value") as string;
  },
  hasStringValue(value: SessionOptionValue): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "string_value");
  },
  clearStringValue(value: SessionOptionValue): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "string_value");
  },
  getBoolValue(value: SessionOptionValue): boolean {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "bool_value") as boolean;
  },
  hasBoolValue(value: SessionOptionValue): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "bool_value");
  },
  clearBoolValue(value: SessionOptionValue): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "bool_value");
  },
  getInt64Value(value: SessionOptionValue): bigint {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "int64_value") as bigint;
  },
  hasInt64Value(value: SessionOptionValue): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "int64_value");
  },
  clearInt64Value(value: SessionOptionValue): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "int64_value");
  },
  getDoubleValue(value: SessionOptionValue): number {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "double_value") as number;
  },
  hasDoubleValue(value: SessionOptionValue): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "double_value");
  },
  clearDoubleValue(value: SessionOptionValue): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "double_value");
  },
  getStringListValue(value: SessionOptionValue): SessionOptionValue_StringListValue {
    return $$protobuf_runtime.getFieldValue($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "string_list_value") as SessionOptionValue_StringListValue;
  },
  hasStringListValue(value: SessionOptionValue): boolean {
    return $$protobuf_runtime.hasField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "string_list_value");
  },
  clearStringListValue(value: SessionOptionValue): void {
    $$protobuf_runtime.clearField($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue", value as unknown as { [key: string]: unknown }, "string_list_value");
  },
} as const;
export interface SessionOptionValue_StringListValue {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SessionOptionValue.StringListValue">;
  "values": string[];
}
export const SessionOptionValue_StringListValue = {
  create(initial: Partial<SessionOptionValue_StringListValue> = {}): SessionOptionValue_StringListValue & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SessionOptionValue.StringListValue"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue.StringListValue", initial as unknown as { [key: string]: unknown });
    return value as unknown as SessionOptionValue_StringListValue & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SessionOptionValue.StringListValue"> };
  },
  encode(value: SessionOptionValue_StringListValue): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue.StringListValue", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): SessionOptionValue_StringListValue {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue.StringListValue", bytes) as unknown as SessionOptionValue_StringListValue & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SessionOptionValue.StringListValue"> };
  },
  toJson(value: SessionOptionValue_StringListValue, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue.StringListValue", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): SessionOptionValue_StringListValue {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SessionOptionValue.StringListValue", value, options);
    return message as unknown as SessionOptionValue_StringListValue & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SessionOptionValue.StringListValue"> };
  },
} as const;
/**
 * EXPERIMENTAL: A request to set session options for an existing or new (implicit)
 * server session.
 *
 * Sessions are persisted and referenced via a transport-level state management, typically
 * RFC 6265 HTTP cookies when using an HTTP transport.  The suggested cookie name or state
 * context key is 'arrow_flight_session_id', although implementations may freely choose their
 * own name.
 *
 * Session creation (if one does not already exist) is implied by this RPC request, however
 * server implementations may choose to initiate a session that also contains client-provided
 * session options at any other time, e.g. on authentication, or when any other call is made
 * and the server wishes to use a session to persist any state (or lack thereof).
 */
export interface SetSessionOptionsRequest {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsRequest">;
  "sessionOptions": { [key: string]: SessionOptionValue };
}
/**
 * EXPERIMENTAL: A request to set session options for an existing or new (implicit)
 * server session.
 *
 * Sessions are persisted and referenced via a transport-level state management, typically
 * RFC 6265 HTTP cookies when using an HTTP transport.  The suggested cookie name or state
 * context key is 'arrow_flight_session_id', although implementations may freely choose their
 * own name.
 *
 * Session creation (if one does not already exist) is implied by this RPC request, however
 * server implementations may choose to initiate a session that also contains client-provided
 * session options at any other time, e.g. on authentication, or when any other call is made
 * and the server wishes to use a session to persist any state (or lack thereof).
 */
export const SetSessionOptionsRequest = {
  create(initial: Partial<SetSessionOptionsRequest> = {}): SetSessionOptionsRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsRequest"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsRequest", initial as unknown as { [key: string]: unknown });
    return value as unknown as SetSessionOptionsRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsRequest"> };
  },
  encode(value: SetSessionOptionsRequest): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsRequest", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): SetSessionOptionsRequest {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsRequest", bytes) as unknown as SetSessionOptionsRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsRequest"> };
  },
  toJson(value: SetSessionOptionsRequest, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsRequest", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): SetSessionOptionsRequest {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsRequest", value, options);
    return message as unknown as SetSessionOptionsRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsRequest"> };
  },
} as const;
/**
 * EXPERIMENTAL: The results (individually) of setting a set of session options.
 *
 * Option names should only be present in the response if they were not successfully
 * set on the server; that is, a response without an Error for a name provided in the
 * SetSessionOptionsRequest implies that the named option value was set successfully.
 */
export interface SetSessionOptionsResult {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsResult">;
  "errors": { [key: string]: SetSessionOptionsResult_Error };
}
/**
 * EXPERIMENTAL: The results (individually) of setting a set of session options.
 *
 * Option names should only be present in the response if they were not successfully
 * set on the server; that is, a response without an Error for a name provided in the
 * SetSessionOptionsRequest implies that the named option value was set successfully.
 */
export const SetSessionOptionsResult = {
  create(initial: Partial<SetSessionOptionsResult> = {}): SetSessionOptionsResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsResult"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsResult", initial as unknown as { [key: string]: unknown });
    return value as unknown as SetSessionOptionsResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsResult"> };
  },
  encode(value: SetSessionOptionsResult): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsResult", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): SetSessionOptionsResult {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsResult", bytes) as unknown as SetSessionOptionsResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsResult"> };
  },
  toJson(value: SetSessionOptionsResult, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsResult", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): SetSessionOptionsResult {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsResult", value, options);
    return message as unknown as SetSessionOptionsResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsResult"> };
  },
} as const;
export interface SetSessionOptionsResult_Error {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsResult.Error">;
  "value": SetSessionOptionsResult_ErrorValue;
}
export const SetSessionOptionsResult_Error = {
  create(initial: Partial<SetSessionOptionsResult_Error> = {}): SetSessionOptionsResult_Error & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsResult.Error"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsResult.Error", initial as unknown as { [key: string]: unknown });
    return value as unknown as SetSessionOptionsResult_Error & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsResult.Error"> };
  },
  encode(value: SetSessionOptionsResult_Error): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsResult.Error", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): SetSessionOptionsResult_Error {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsResult.Error", bytes) as unknown as SetSessionOptionsResult_Error & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsResult.Error"> };
  },
  toJson(value: SetSessionOptionsResult_Error, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsResult.Error", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): SetSessionOptionsResult_Error {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.SetSessionOptionsResult.Error", value, options);
    return message as unknown as SetSessionOptionsResult_Error & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.SetSessionOptionsResult.Error"> };
  },
} as const;
/**
 * EXPERIMENTAL: A request to access the session options for the current server session.
 *
 * The existing session is referenced via a cookie header or similar (see
 * SetSessionOptionsRequest above); it is an error to make this request with a missing,
 * invalid, or expired session cookie header or other implementation-defined session
 * reference token.
 */
export interface GetSessionOptionsRequest {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.GetSessionOptionsRequest">;
}
/**
 * EXPERIMENTAL: A request to access the session options for the current server session.
 *
 * The existing session is referenced via a cookie header or similar (see
 * SetSessionOptionsRequest above); it is an error to make this request with a missing,
 * invalid, or expired session cookie header or other implementation-defined session
 * reference token.
 */
export const GetSessionOptionsRequest = {
  create(initial: Partial<GetSessionOptionsRequest> = {}): GetSessionOptionsRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.GetSessionOptionsRequest"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.GetSessionOptionsRequest", initial as unknown as { [key: string]: unknown });
    return value as unknown as GetSessionOptionsRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.GetSessionOptionsRequest"> };
  },
  encode(value: GetSessionOptionsRequest): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.GetSessionOptionsRequest", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): GetSessionOptionsRequest {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.GetSessionOptionsRequest", bytes) as unknown as GetSessionOptionsRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.GetSessionOptionsRequest"> };
  },
  toJson(value: GetSessionOptionsRequest, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.GetSessionOptionsRequest", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): GetSessionOptionsRequest {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.GetSessionOptionsRequest", value, options);
    return message as unknown as GetSessionOptionsRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.GetSessionOptionsRequest"> };
  },
} as const;
/**
 * EXPERIMENTAL: The result containing the current server session options.
 */
export interface GetSessionOptionsResult {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.GetSessionOptionsResult">;
  "sessionOptions": { [key: string]: SessionOptionValue };
}
/**
 * EXPERIMENTAL: The result containing the current server session options.
 */
export const GetSessionOptionsResult = {
  create(initial: Partial<GetSessionOptionsResult> = {}): GetSessionOptionsResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.GetSessionOptionsResult"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.GetSessionOptionsResult", initial as unknown as { [key: string]: unknown });
    return value as unknown as GetSessionOptionsResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.GetSessionOptionsResult"> };
  },
  encode(value: GetSessionOptionsResult): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.GetSessionOptionsResult", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): GetSessionOptionsResult {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.GetSessionOptionsResult", bytes) as unknown as GetSessionOptionsResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.GetSessionOptionsResult"> };
  },
  toJson(value: GetSessionOptionsResult, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.GetSessionOptionsResult", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): GetSessionOptionsResult {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.GetSessionOptionsResult", value, options);
    return message as unknown as GetSessionOptionsResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.GetSessionOptionsResult"> };
  },
} as const;
/**
 * Request message for the "Close Session" action.
 *
 * The existing session is referenced via a cookie header.
 */
export interface CloseSessionRequest {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CloseSessionRequest">;
}
/**
 * Request message for the "Close Session" action.
 *
 * The existing session is referenced via a cookie header.
 */
export const CloseSessionRequest = {
  create(initial: Partial<CloseSessionRequest> = {}): CloseSessionRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CloseSessionRequest"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CloseSessionRequest", initial as unknown as { [key: string]: unknown });
    return value as unknown as CloseSessionRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CloseSessionRequest"> };
  },
  encode(value: CloseSessionRequest): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CloseSessionRequest", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): CloseSessionRequest {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CloseSessionRequest", bytes) as unknown as CloseSessionRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CloseSessionRequest"> };
  },
  toJson(value: CloseSessionRequest, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CloseSessionRequest", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): CloseSessionRequest {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CloseSessionRequest", value, options);
    return message as unknown as CloseSessionRequest & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CloseSessionRequest"> };
  },
} as const;
/**
 * The result of closing a session.
 */
export interface CloseSessionResult {
  $extensions?: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CloseSessionResult">;
  "status": CloseSessionResult_Status;
}
/**
 * The result of closing a session.
 */
export const CloseSessionResult = {
  create(initial: Partial<CloseSessionResult> = {}): CloseSessionResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CloseSessionResult"> } {
    const value = $$protobuf_runtime.createMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CloseSessionResult", initial as unknown as { [key: string]: unknown });
    return value as unknown as CloseSessionResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CloseSessionResult"> };
  },
  encode(value: CloseSessionResult): Uint8Array {
    return $$protobuf_runtime.encodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CloseSessionResult", value as unknown as { [key: string]: unknown });
  },
  decode(bytes: Uint8Array): CloseSessionResult {
    return $$protobuf_runtime.decodeMessage($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CloseSessionResult", bytes) as unknown as CloseSessionResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CloseSessionResult"> };
  },
  toJson(value: CloseSessionResult, options?: $$protobuf_runtime.JsonOptions): $$protobuf_runtime.JsonValue {
    return $$protobuf_runtime.toJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CloseSessionResult", value as unknown as { [key: string]: unknown }, options);
  },
  fromJson(value: unknown, options?: $$protobuf_runtime.JsonOptions): CloseSessionResult {
    const message = $$protobuf_runtime.fromJson($$protobuf_runtime.defaultRegistry, "arrow.flight.protocol.CloseSessionResult", value, options);
    return message as unknown as CloseSessionResult & { $extensions: $$protobuf_runtime.ExtensionSet<"arrow.flight.protocol.CloseSessionResult"> };
  },
} as const;
/**
 * A flight service is an endpoint for retrieving or storing Arrow data. A
 * flight service can expose one or more predefined endpoints that can be
 * accessed using the Arrow Flight Protocol. Additionally, a flight service
 * can expose a set of actions that are available.
 */
export interface FlightServiceClient {
  /**
   * Handshake between client and server. Depending on the server, the
   * handshake may be required to determine the token that should be used for
   * future operations. Both request and response are streams to allow multiple
   * round-trips depending on auth mechanism.
   */
  "handshake"(request: AsyncIterable<HandshakeRequest>): AsyncIterable<HandshakeResponse>;
  /**
   * Get a list of available streams given a particular criteria. Most flight
   * services will expose one or more streams that are readily available for
   * retrieval. This api allows listing the streams available for
   * consumption. A user can also provide a criteria. The criteria can limit
   * the subset of streams that can be listed via this interface. Each flight
   * service allows its own definition of how to consume criteria.
   */
  "listFlights"(request: Criteria): AsyncIterable<FlightInfo>;
  /**
   * For a given FlightDescriptor, get information about how the flight can be
   * consumed. This is a useful interface if the consumer of the interface
   * already can identify the specific flight to consume. This interface can
   * also allow a consumer to generate a flight stream through a specified
   * descriptor. For example, a flight descriptor might be something that
   * includes a SQL statement or a Pickled Python operation that will be
   * executed. In those cases, the descriptor will not be previously available
   * within the list of available streams provided by ListFlights but will be
   * available for consumption for the duration defined by the specific flight
   * service.
   */
  "getFlightInfo"(request: FlightDescriptor): Promise<FlightInfo>;
  /**
   * For a given FlightDescriptor, start a query and get information
   * to poll its execution status. This is a useful interface if the
   * query may be a long-running query. The first PollFlightInfo call
   * should return as quickly as possible. (GetFlightInfo doesn't
   * return until the query is complete.)
   *
   * A client can consume any available results before
   * the query is completed. See PollInfo.info for details.
   *
   * A client can poll the updated query status by calling
   * PollFlightInfo() with PollInfo.flight_descriptor. A server
   * should not respond until the result would be different from last
   * time. That way, the client can "long poll" for updates
   * without constantly making requests. Clients can set a short timeout
   * to avoid blocking calls if desired.
   *
   * A client can't use PollInfo.flight_descriptor after
   * PollInfo.expiration_time passes. A server might not accept the
   * retry descriptor anymore and the query may be cancelled.
   *
   * A client may use the CancelFlightInfo action with
   * PollInfo.info to cancel the running query.
   */
  "pollFlightInfo"(request: FlightDescriptor): Promise<PollInfo>;
  /**
   * For a given FlightDescriptor, get the Schema as described in Schema.fbs::Schema
   * This is used when a consumer needs the Schema of flight stream. Similar to
   * GetFlightInfo this interface may generate a new flight that was not previously
   * available in ListFlights.
   */
  "getSchema"(request: FlightDescriptor): Promise<SchemaResult>;
  /**
   * Retrieve a single stream associated with a particular descriptor
   * associated with the referenced ticket. A Flight can be composed of one or
   * more streams where each stream can be retrieved using a separate opaque
   * ticket that the flight service uses for managing a collection of streams.
   */
  "doGet"(request: Ticket): AsyncIterable<FlightData>;
  /**
   * Push a stream to the flight service associated with a particular
   * flight stream. This allows a client of a flight service to upload a stream
   * of data. Depending on the particular flight service, a client consumer
   * could be allowed to upload a single stream per descriptor or an unlimited
   * number. In the latter, the service might implement a 'seal' action that
   * can be applied to a descriptor once all streams are uploaded.
   */
  "doPut"(request: AsyncIterable<FlightData>): AsyncIterable<PutResult>;
  /**
   * Open a bidirectional data channel for a given descriptor. This
   * allows clients to send and receive arbitrary Arrow data and
   * application-specific metadata in a single logical stream. In
   * contrast to DoGet/DoPut, this is more suited for clients
   * offloading computation (rather than storage) to a Flight service.
   */
  "doExchange"(request: AsyncIterable<FlightData>): AsyncIterable<FlightData>;
  /**
   * Flight services can support an arbitrary number of simple actions in
   * addition to the possible ListFlights, GetFlightInfo, DoGet, DoPut
   * operations that are potentially available. DoAction allows a flight client
   * to do a specific action against a flight service. An action includes
   * opaque request and response objects that are specific to the type action
   * being undertaken.
   */
  "doAction"(request: Action): AsyncIterable<Result>;
  /**
   * A flight service exposes all of the available action types that it has
   * along with descriptions. This allows different flight consumers to
   * understand the capabilities of the flight service.
   */
  "listActions"(request: Empty): AsyncIterable<ActionType>;
}
