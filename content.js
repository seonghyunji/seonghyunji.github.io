// Project order follows completion dates. For tied dates, keep the Notion table order.
const projects = [
  {
    "id": "fence",
    "group": 3,
    "short": "Expandable Fence",
    "title": [
      "길이 조절형 펜스로봇",
      "Mobile robot with an extendable barrier"
    ],
    "cover": "fenceExtended",
    "date": "2022.09 — 2022.12",
    "summary": [
      "행사장에서 원하는 위치로 이동한 뒤 양쪽으로 펼쳐지는 펜스로봇의 프레임과 직선 구동부를 설계했습니다.",
      "I designed the frame and linear drive for a mobile crowd barrier that extends on both sides."
    ],
    "role": [
      "알루미늄 프레임과 펜스 확장 기구 설계",
      "Design of the aluminum frame and extension mechanism"
    ],
    "lead": [
      "행사장에서 통제 구간이 바뀔 때마다 여러 개의 펜스를 옮기는 수고를 줄이고 싶었습니다. 저희 팀은 앱으로 위치와 길이를 조절할 수 있는 펜스로봇을 제작했습니다.",
      "Changing the layout of an event often means moving several barriers by hand. Our team built a mobile barrier that an operator can drive into position and extend using a phone app."
    ],
    "sections": [
      [
        [
          "외부 브래킷 없이 조립한 프레임",
          "A frame without external brackets"
        ],
        [
          "알루미늄 프로파일에 볼트가 통과할 구멍을 뚫고, 맞물리는 프로파일에는 탭 가공으로 나사산을 냈습니다. 이렇게 프로파일끼리 직접 체결하고, 바퀴와 조향장치를 프레임에 고정하는 부품은 3D 프린팅으로 제작했습니다.",
          "I designed the frame so the aluminum profiles could bolt directly together. We drilled clearance holes in one profile and tapped the mating profile, then 3D-printed mounts for the wheels and steering assembly."
        ],
        [
          [
            "fence",
            "접힌 상태의 펜스",
            "Retracted barrier"
          ],
          [
            "fenceWheel",
            "바퀴와 조향장치",
            "Wheel and steering assembly"
          ]
        ]
      ],
      [
        [
          "타이밍 벨트 구동과 가이드봉 정렬",
          "Belt drive and guide rod alignment"
        ],
        [
          "모터 축과 리드스크루에 풀리를 달고 타이밍 벨트로 연결했습니다. 스크루가 회전하면 안쪽 프레임이 가이드봉을 따라 직선으로 움직입니다. 조립할 때는 리니어 부싱이 움직이는 구간 전체에 걸쳐 두 가이드봉과 스크루를 평행하게 맞추는 일이 가장 까다로웠습니다.",
          "A timing belt transmits rotation from the motor to the lead screw. As the screw turns, the inner frame slides along guide rods on linear bushings. The hardest part of assembly was keeping the guide rods parallel to the screw over the full travel of the frame."
        ],
        [
          [
            "fenceDrive",
            "두 가이드봉 사이의 리드스크루와 타이밍 벨트",
            "Lead screw and timing belt between the guide rods"
          ],
          [
            "fenceExtended",
            "양쪽 프레임을 펼친 상태",
            "Both sides extended"
          ]
        ]
      ],
      [
        [
          "주행과 확장 시연",
          "Driving and extension"
        ],
        [
          "펜스를 접은 채로 주행한 뒤 차체를 멈추고 양쪽 프레임을 펼쳤습니다. 앱에서 주행과 펜스 확장을 각각 제어할 수 있습니다.",
          "We drove the robot with the barrier retracted, then stopped the base and extended both sides. The app has separate controls for driving and extending the barrier."
        ],
        [],
        null,
        [
          [
            "drive",
            "fence",
            "펜스 주행",
            "Driving the barrier"
          ],
          [
            "extension",
            "fenceExtended",
            "양쪽 프레임 확장",
            "Extending both sides"
          ]
        ]
      ],
      [
        [
          "펜스로봇 두 대의 배치 시뮬레이션",
          "Two-robot deployment simulation"
        ],
        [
          "시뮬레이션에서 두 대의 로봇이 나란히 이동하다가 간격을 벌리고, 양쪽 프레임을 펼쳐 하나의 긴 펜스를 만듭니다.",
          "This simulation shows two robots moving together, spacing themselves apart and extending their frames to form one continuous barrier."
        ],
        [],
        false,
        [
          [
            "fencePair",
            "fencePair",
            "두 대의 이동 및 확장 시뮬레이션",
            "Simulated motion and extension of two barriers"
          ]
        ]
      ]
    ],
    "menu": [
      "펜스로봇",
      "Extendable barrier"
    ]
  },
  {
    "id": "cargo",
    "group": 3,
    "short": "Material Handling",
    "title": [
      "바퀴형 그리퍼를 장착한 물류로봇",
      "Mobile robot with a wheel gripper"
    ],
    "cover": "cargoBuilt",
    "date": "2022.09 — 2022.12",
    "summary": [
      "두 바퀴로 상자를 잡아 올리는 그리퍼와 이동식 차체를 설계했습니다. 시제품으로 상자를 들어 올리고, 별도 주행 시험에서 교차로를 통과했습니다.",
      "I designed a wheel gripper and a mobile chassis. The prototype lifted a box and, in a separate test, followed a line through an intersection."
    ],
    "role": [
      "차체와 바퀴형 그리퍼 설계, 아크릴 가공 도면(DXF)과 3D 프린팅 모델(STL) 제작",
      "Chassis and wheel gripper design, DXF drawings for acrylic cutting and STL models for 3D printing"
    ],
    "lead": [
      "기초로봇공학실험에서 상자를 집어 지정된 지점까지 옮기는 로봇을 설계했습니다. 차체 아래의 바퀴는 주행에 쓰고, 앞쪽에 달린 바퀴 한 쌍은 상자를 잡고 들어 올리는 데 사용했습니다.",
      "Our robotics lab project was to pick up a box and deliver it along a marked route. I designed a chassis with two sets of wheels. The lower wheels drive the robot, while the front pair grips and lifts the box."
    ],
    "sections": [
      [
        [
          "차체 설계와 시제품",
          "From CAD to prototype"
        ],
        [
          "아크릴 상판과 하판 사이에 제어 기판과 구동 부품을 배치했습니다. 그리퍼 중앙에는 상자의 태그를 읽기 위한 RFID 리더기를 달았습니다.",
          "I arranged the control electronics and drive components between two acrylic plates. An RFID reader sits between the gripper wheels, facing the box."
        ],
        [
          [
            "cargoRear",
            "차체와 전면 구동부 CAD 모델",
            "CAD layout of the chassis and front assembly"
          ],
          [
            "cargoBuilt",
            "조립을 마친 물류로봇",
            "Assembled robot"
          ]
        ],
        null,
        null,
        {
          "title": [
            "설계와 조립 과정 사진 4장",
            "Design and assembly · 4 photos"
          ],
          "images": [
            [
              "cargoProfile",
              "차체와 그리퍼의 측면 CAD 모델",
              "Side view of the CAD model"
            ],
            [
              "cargoAssembly",
              "차체에 그리퍼를 장착한 모습",
              "Gripper mounted on the chassis"
            ],
            [
              "cargoPair",
              "3D 프린팅한 프레임과 모터 조립체",
              "Printed frame and wheel motors"
            ],
            [
              "cargoMount",
              "RFID 리더기 장착 전의 전면 구조",
              "Front assembly before fitting the RFID reader"
            ]
          ]
        }
      ],
      [
        [
          "바퀴형 그리퍼의 작동 원리",
          "How the wheel gripper works"
        ],
        [
          "서보모터가 두 바퀴 사이의 간격을 좁혀 상자 양쪽을 잡습니다. 이때 두 바퀴를 서로 반대 방향으로 돌리면 타이어와 상자 사이의 마찰로 상자가 위로 올라갑니다.",
          "A servo closes the gap between the wheels until they grip opposite sides of the box. The wheels turn in opposite directions so that both tires pull the box upward by friction."
        ],
        [],
        null,
        [
          [
            "cargoMotion",
            "cargoMotion",
            "상자를 들어 올리는 그리퍼의 동작 · 시뮬레이션",
            "Simulation of the gripper lifting a box"
          ],
          [
            null,
            "cargoReader",
            "두 바퀴 사이에 장착한 RFID 리더기",
            "RFID reader between the wheels"
          ]
        ],
        {
          "title": [
            "관절 구조와 상자 위치 보기",
            "View the linkage and box position"
          ],
          "images": [
            [
              "cargoJoint",
              "서보모터와 바퀴 구동부의 연결 구조",
              "Servo linkage and wheel motor"
            ],
            [
              "transport",
              "상자와 그리퍼의 상대 위치",
              "Box positioned between the wheels"
            ]
          ]
        }
      ],
      [
        [
          "그리퍼 개폐와 상자 인양 시험",
          "Gripper and lift tests"
        ],
        [
          "먼저 상자 없이 두 바퀴 사이의 간격이 변하는지 확인했습니다. 이어 흰색 상자를 그리퍼 사이에 놓고 시험했습니다. 두 번째 영상의 11초 지점부터 바퀴가 상자를 잡고 들어 올리는 모습을 볼 수 있습니다.",
          "We first tested the gripper without a load. We then placed a white box between the wheels. At 11 seconds in the second video, the wheels grip the box and lift its feet clear of the table."
        ],
        [],
        false,
        [
          [
            "cargoSpacing",
            "cargoSpacing",
            "그리퍼 개폐 시험",
            "Opening and closing the gripper"
          ],
          [
            "cargoLift",
            "cargoLift",
            "흰색 상자 인양 시험",
            "Lifting the white box"
          ]
        ]
      ],
      [
        [
          "아크릴 가공과 조립 여유",
          "Acrylic plates and assembly clearance"
        ],
        [
          "조립하면서 CAD 모델에는 없던 납땜 부위가 기판 아래로 돌출된 것을 확인했습니다. 다음 설계에서는 기판 아래에 약 3 mm의 여유를 두고, 체결 구멍을 설계하기 전에 실제 볼트와 너트의 치수를 확인하기로 했습니다.",
          "During assembly, I found that the CAD model omitted the solder joints under the board. For the next design, I planned to leave about 3 mm of clearance beneath the board and check the available fasteners before sizing the holes."
        ],
        [
          [
            "cargoTop",
            "아크릴 상판 도면 · 140 × 100 mm",
            "Acrylic top plate · 140 × 100 mm"
          ],
          [
            "cargoBottom",
            "아크릴 하판 도면 · 150 × 100 mm",
            "Acrylic bottom plate · 150 × 100 mm"
          ]
        ]
      ],
      [
        [
          "라인 주행 시험",
          "Line-following tests"
        ],
        [
          "상자 인양과 별도로, 적외선 센서 세 개를 사용해 바닥의 선을 따라 주행하는 시험을 진행했습니다. 교차로에서 직진과 방향 전환을 확인했지만, 주어진 배터리와 회로에서는 구동이 일정하지 않았습니다.",
          "In a separate test, the robot used three infrared sensors to follow the course markings. It drove straight through an intersection and turned at a junction, although operation was inconsistent with the supplied battery and circuit."
        ],
        [],
        null,
        [
          [
            "cargoRoute",
            "cargoRoute",
            "시험 코스 주행",
            "Course run"
          ]
        ],
        {
          "title": [
            "시험 환경과 센서 배치 사진 2장",
            "Test setup and sensors · 2 photos"
          ],
          "images": [
            [
              "cargoCourse",
              "주행 시험 코스와 로봇",
              "Robot on the test course"
            ],
            [
              "cargoFace",
              "전면 그리퍼와 하부 센서 위치",
              "Gripper and sensor positions"
            ]
          ]
        }
      ]
    ],
    "menu": [
      "물류로봇",
      "Mobile manipulator"
    ]
  },
  {
    "id": "line",
    "group": 3,
    "short": "Line Following",
    "title": [
      "라인트레이싱 로봇",
      "Compact line-following robot"
    ],
    "cover": ["lineLit", "lineModel"],
    "date": "2022.09 — 2022.12",
    "summary": [
      "로봇을 최대한 작게 만들기 위해 두 바퀴 사이에 기판과 구동부를 모았습니다. 차체 전체를 직접 설계하고 아크릴 상·하판을 레이저로 절단해 조립했습니다.",
      "I designed the entire chassis around the space between the wheels. To keep the robot compact, I stacked the electronics above the drive components and laser-cut the acrylic plates to fit."
    ],
    "role": [
      "차체 전체 설계, 아크릴 상·하판 레이저 커팅 및 조립, RGB 센서 고정부 설계·제작",
      "Full chassis design, laser cutting and assembly of the acrylic plates, and design and fabrication of the RGB sensor mount"
    ],
    "lead": [
      "바닥의 선을 따라 코스를 빠르게 완주하는 로봇을 만들었습니다. 차체 전체를 설계하면서 가장 신경 쓴 부분은 크기였습니다. 기판과 구동부는 두 바퀴 사이에 최대한 모으고, 바닥 색을 읽는 RGB 센서는 차체 그림자를 피하도록 앞쪽으로 뺐습니다.",
      "Our goal was to follow a marked course at speed. I designed the entire chassis with a small footprint in mind. I packed the electronics and drive components between the wheels while keeping the RGB sensor out front, clear of the chassis shadow."
    ],
    "sections": [
      [
        [
          "두 바퀴 사이에 모은 기판과 구동부",
          "Fitting the electronics and drive between the wheels"
        ],
        [
          "차체의 길이와 폭을 줄이기 위해 구동부 위에 제어 기판을 배치했습니다. 바퀴가 들어가는 자리는 상판 양옆을 파내고, 기판과 바퀴 사이에 남는 공간까지 활용해 상판의 외곽선을 정했습니다.",
          "I placed the control board above the drive components to keep the chassis short and narrow. I shaped the top plate around the wheels, using the space between each wheel and the board for the frame."
        ],
        [
          [
            "lineModel",
            "뒤쪽을 줄이기 전의 차체 설계",
            "Chassis design before trimming the rear edge"
          ],
          [
            "lineTop",
            "위에서 본 기판과 바퀴 배치",
            "Board and wheel layout from above"
          ]
        ],
        false,
        null,
        {
          "title": [
            "조립 과정 사진 2장",
            "Assembly · 2 photos"
          ],
          "images": [
            [
              "lineSide",
              "상판과 기판의 조립 상태",
              "Top plate and circuit board"
            ],
            [
              "lineRear",
              "후면 기판과 전원 커넥터",
              "Rear board and power connector"
            ]
          ]
        }
      ],
      [
        [
          "아크릴 상·하판 레이저 커팅과 조립",
          "Laser cutting and assembling the acrylic chassis"
        ],
        [
          "상판과 하판의 외곽선부터 기판과 지지대를 고정할 구멍의 위치까지 직접 설계했습니다. 레이저 커팅기로 아크릴 두 장을 잘라 조립한 뒤, 부품 위치를 바꾸지 않고도 더 줄일 수 있는 부분을 찾아 판 뒤쪽을 잘라냈습니다.",
          "I designed both acrylic plates, including the outlines and the mounting holes for the circuit board and standoffs. I cut the plates with a laser cutter and assembled the chassis. Once I could see how the parts fit, I trimmed the rear edge to shorten the chassis without moving any components."
        ],
        [
          [
            "lineFront",
            "차체 정면과 센서 고정부",
            "Front view of the acrylic plates and sensor mount"
          ],
          [
            "lineStack",
            "구동부 위에 배치한 기판",
            "Side view of the board above the drive assembly"
          ]
        ],
        false,
        null,
        {
          "title": ["배선 후 상판과 후면 보기 · 사진 2장", "Wired chassis from above and behind · 2 photos"],
          "images": [
            [
              "lineWiring",
              "상판 위의 기판과 배선 경로",
              "Board placement and wiring on the top plate"
            ],
            [
              "linePower",
              "후면에 세운 전원 기판",
              "Power board mounted vertically at the rear"
            ]
          ]
        }
      ],
      [
        [
          "RGB 센서를 앞쪽에 둔 이유",
          "Why the RGB sensor sits out front"
        ],
        [
          "차체 아래에 센서를 달면 상판이 주변광을 가려 바닥에서 반사되는 빛이 줄어들 수 있다고 생각했습니다. 그래서 센서가 바라보는 지점이 차체 밖에 오도록 아치형 고정부를 설계했습니다.",
          "I was concerned that the chassis might shade the floor beneath the sensor and reduce the light reflected back to it. I designed an arched mount that positions the RGB sensor beyond the front edge of the chassis."
        ],
        [
          [
            "lineMount",
            "아치형 센서 고정부를 녹색으로 표시한 측면도",
            "Side view with the arched mount in green"
          ],
          [
            "lineProfile",
            "차체 앞쪽으로 뻗은 센서 고정부",
            "Sensor mount on the assembled robot"
          ]
        ]
      ],
      [
        [
          "센서 배치와 조명 조건",
          "Sensor layout and lighting"
        ],
        [
          "라인 감지 센서는 차체 앞쪽에 나란히 두고 RGB 센서는 그보다 더 앞에 고정했습니다. 전방 배치와 하부 배치의 색 판별 정확도는 비교 실험으로 확인하지 않았습니다.",
          "I mounted the RGB sensor ahead of the row of line sensors. We did not compare color recognition accuracy between this position and a position under the chassis."
        ],
        [
          [
            "line",
            "라인 감지 센서와 중앙의 RGB 센서 고정부",
            "Line sensors and central RGB sensor mount"
          ],
          [
            "lineLit",
            "전원을 켰을 때 센서 아래에 비친 빛",
            "Illuminated area beneath the powered sensor"
          ]
        ]
      ]
    ],
    "menu": [
      "라인트레이싱 로봇",
      "Line-following robot"
    ]
  },
  {
    "id": "arm",
    "group": 2,
    "short": "Robot Arm",
    "sub": [
      "4자유도 로봇팔",
      "4-DOF arm"
    ],
    "title": [
      "책상 고정형 4자유도 비서 로봇팔",
      "Desk-mounted 4-DOF assistive arm"
    ],
    "date": "2025.03 — 2025.06",
    "cover": ["armPen", "arm"],
    "tags": [
      "CAD",
      "Link Design",
      "Assembly"
    ],
    "summary": [
      "펜과 간식을 집는 책상 고정형 로봇팔을 설계했습니다. 곡선형 링크를 적용해 팔을 접을 때 발생하는 간섭을 줄이고, 그리퍼의 한쪽 핑거를 모터 축에 직접 연결했습니다.",
      "I designed a desk-mounted arm to pick up pens and snacks. Curved links reduced interference as the arm folded. I connected one gripper finger directly to the motor shaft."
    ],
    "role": [
      "전체 기구 설계, 모터 배선 및 납땜 참여",
      "Mechanical design of the full assembly, motor wiring and soldering"
    ],
    "lead": [
      "저희 팀 여섯 명은 책상에서 작업하는 사람이 손짓으로 펜을 건네받을 수 있도록 비서 로봇팔을 제작했습니다. 저는 필요한 동작과 예산을 고려해 4자유도 구조를 선택하고 클램프부터 그리퍼까지 설계했습니다.",
      "Our six-person team built an assistive arm so a person working at a desk could request a pen with a hand gesture. I chose a four-axis layout to fit the tasks and budget and designed the hardware from the desk clamp to the gripper."
    ],
    "sections": [
      [
        [
          "팔을 접을 때의 링크 간섭 개선",
          "Reducing interference as the arm folds"
        ],
        [
          "초기 시제품은 팔을 접을 때 직선형 링크끼리 부딪혔습니다. 두 링크 사이에 여유 공간이 생기도록 형상을 곡선으로 바꿨고, 같은 동작에서 간섭이 줄어든 것을 확인했습니다. 모터에 가해지는 부하를 줄이기 위해 링크의 불필요한 부분도 덜어냈습니다.",
          "When I folded the first prototype, the straight links collided. I curved the links to create clearance and observed less interference when folding the arm. I also removed excess material from the links to reduce the load on the motors."
        ],
        [
          [
            "arm",
            "곡선 링크를 적용한 로봇팔",
            "Arm with curved links"
          ],
          [
            "wrist",
            "손목 관절과 직결형 그리퍼",
            "Wrist joint and direct-drive gripper"
          ]
        ]
      ],
      [
        [
          "한쪽 핑거를 모터 축에 직접 연결",
          "Direct drive for one gripper finger"
        ],
        [
          "초기에는 링크 두 개로 모터의 회전을 그리퍼에 전달하는 방식을 검토했습니다. 손목 끝의 무게를 줄이고 구조를 단순화하기 위해 중간 링크를 없애고 한쪽 핑거를 모터 축에 직접 연결했습니다.",
          "I initially considered a two-link transmission for the gripper. To reduce weight at the wrist and simplify the mechanism, I removed the intermediate links and mounted one finger directly on the motor shaft."
        ],
        [],
        false,
        [
          [
            "armCAD",
            "armClose",
            "제어함 내부와 그리퍼 개폐 동작 · CAD 영상",
            "CAD walkthrough of the enclosure and gripper motion"
          ]
        ]
      ],
      [
        [
          "책상 고정과 배선",
          "Desk mounting and cable routing"
        ],
        [
          "책상 두께에 맞춰 조일 수 있는 클램프 위에 제어·통신 기판을 모았습니다. 케이스를 열지 않고 케이블을 꽂을 수 있도록 커넥터를 바깥쪽으로 향하게 배치했습니다. 모터 배선과 납땜에 참여하면서 관절이 회전할 때 선이 걸리거나 꼬이지 않도록 배선 경로를 정했습니다.",
          "I grouped the control and communication boards above an adjustable desk clamp. I oriented the connectors toward openings in the enclosure for access without removing the lid. I also helped route and solder the motor wires, allowing for joint rotation to avoid snags."
        ],
        [
          [
            "clamp",
            "책상 고정용 클램프와 제어함",
            "Desk clamp and electronics enclosure"
          ],
          [
            "armCAD",
            "제어함 내부 기판 배치",
            "Board layout inside the enclosure"
          ]
        ]
      ],
      [
        [
          "팀 시연 · 펜 전달과 간식 집기",
          "Team demonstration"
        ],
        [
          "책상에 고정한 시제품으로 펜을 집어 사용자의 손에 건네고, 별도 거치대에 놓인 간식을 집어 올리는 동작을 시연했습니다.",
          "Our team demonstrated the prototype picking up a pen and handing it to the user, then lifting a snack from a dispenser."
        ],
        [],
        false,
        [
          [
            "armPen",
            "armPen",
            "펜을 집어 손에 건네는 동작",
            "Picking up and handing over a pen"
          ],
          [
            "armPick",
            "armPick",
            "거치대에서 간식 집기",
            "Picking up a snack"
          ]
        ]
      ]
    ],
    "menu": [
      "비서 로봇팔",
      "Desk-mounted arm"
    ]
  },
  {
    "id": "mobile",
    "group": 3,
    "short": "Mobile Robot",
    "sub": [
      "차동구동 플랫폼",
      "Differential drive"
    ],
    "title": [
      "라이다와 카메라를 탑재한 이동로봇",
      "Mobile robot with LiDAR and a camera"
    ],
    "date": "2025.03 — 2025.06",
    "cover": ["mobileBuilt", "mobileFrontCAD"],
    "tags": [
      "LiDAR",
      "Camera",
      "Differential Drive"
    ],
    "summary": [
      "이동로봇의 차체와 센서 고정부를 설계했습니다. 카메라 흔들림을 줄이기 위해 폭이 넓은 지지대를 시험한 뒤, 무게를 줄이려고 가느다란 기둥으로 바꿨습니다.",
      "I designed the chassis and sensor mounts. I tested a wide camera support to reduce vibration, then switched to a slimmer mast to save weight."
    ],
    "role": [
      "차체, 카메라 지지대, 라이다 고정부 설계",
      "Design of the chassis, camera mast and LiDAR mount"
    ],
    "lead": [
      "세 명이 함께 장애물을 피하며 사람을 따라가는 이동로봇을 제작했습니다. 저는 기구 설계를 전담하고, 두 팀원은 주행과 사람 추적 소프트웨어를 개발했습니다.",
      "Three of us built a mobile robot to follow a person and avoid obstacles. I handled the mechanical design, and my teammates developed the navigation and tracking software."
    ],
    "sections": [
      [
        [
          "라이다는 차체 중앙에, 카메라는 기둥 위에",
          "Placing the two sensors"
        ],
        [
          "라이다는 주변 장애물을 감지하도록 차체 중앙에 고정했습니다. 카메라는 사람의 상체가 시야에 들어오도록 차체 가장자리에 세운 기둥 위에 장착했습니다. 팀원들은 카메라 영상에서 사람의 양쪽 어깨와 골반 위치를 추적했습니다.",
          "I mounted the LiDAR at the center of the chassis to scan nearby obstacles. I raised the camera on a mast at the edge of the chassis to keep a person’s upper body in view. My teammates tracked the person’s shoulders and hips in the camera feed."
        ],
        [
          [
            "mobileFrontCAD",
            "센서 높이와 위치를 보여주는 CAD 모델",
            "CAD model showing the sensor positions"
          ],
          [
            "mobileBuilt",
            "카메라와 라이다를 장착한 최종형",
            "Assembled robot with both sensors"
          ]
        ],
        false,
        null,
        {
          "title": [
            "카메라 체결부와 지지대 설계 보기",
            "Camera mount and mast details"
          ],
          "images": [
            [
              "mobile",
              "카메라 지지대와 차체",
              "Camera mast and chassis"
            ],
            [
              "mount",
              "카메라와 기둥을 연결하는 체결부",
              "Joint between the camera and mast"
            ]
          ]
        }
      ],
      [
        [
          "차체 상·하부 배치와 차동구동",
          "Chassis layout and differential drive"
        ],
        [
          "차체 윗면에는 라이다 고정부 양옆에 제어 기판을 배치했습니다. 아랫면에는 배터리와 두 구동 모터를 고정하고, 반대쪽 끝을 볼 캐스터로 받쳤습니다. 좌우 바퀴의 회전 속도 차로 방향을 바꾸는 구조입니다.",
          "I placed the control boards on either side of the LiDAR mount. Underneath, I mounted the battery and two drive motors, with a ball caster supporting the opposite end. The robot steers by varying the speed of each wheel."
        ],
        [
          [
            "mobileAbove",
            "윗면 · 라이다 고정부와 제어 기판",
            "Top · LiDAR mount and control boards"
          ],
          [
            "mobileBelow",
            "아랫면 · 배터리, 모터와 볼 캐스터",
            "Underside · battery, motors and ball caster"
          ]
        ],
        false,
        null,
        {
          "title": [
            "차체와 구동부 CAD 보기",
            "Chassis and drivetrain CAD views"
          ],
          "images": [
            [
              "mobileLayoutCAD",
              "차체와 센서 배치",
              "Chassis and sensor layout"
            ],
            [
              "base",
              "라이다 고정부와 구동부 상세",
              "LiDAR mount and drivetrain"
            ]
          ]
        }
      ],
      [
        [
          "카메라 지지대의 진동과 무게",
          "Camera vibration and mast weight"
        ],
        [
          "주행 중 카메라의 흔들림을 줄이기 위해 폭이 넓은 지지대를 설계해 차체에 장착했습니다. 하지만 지지대가 너무 무거워 최종형에는 가느다란 기둥을 사용했습니다.",
          "I tried a wide camera support to limit vibration while the robot was moving. Once mounted, the support proved too heavy, so I used a slender mast for the final build."
        ],
        [
          [
            "mobileTrial",
            "시험형 · 폭이 넓은 카메라 지지대",
            "Prototype · wide camera support"
          ],
          [
            "mobileHall",
            "최종형 · 가느다란 카메라 지지대",
            "Final build · slender camera mast"
          ]
        ],
        false,
        null,
        {
          "title": [
            "지지대 변경 전후 CAD 비교",
            "Compare the two mast designs in CAD"
          ],
          "images": [
            [
              "mobileWide",
              "넓은 지지대를 적용한 시험안",
              "Prototype with a wide support"
            ],
            [
              "mobileSlim",
              "가느다란 지지대를 적용한 최종 설계",
              "Final design with a slim mast"
            ]
          ]
        }
      ],
      [
        [
          "실내 장애물 회피 시험",
          "Indoor obstacle avoidance tests"
        ],
        [
          "팀은 상자와 가림판을 놓은 실내 코스에서 두 가지 장애물 회피 방식을 시험했습니다. 첫 번째 영상은 Nav2 주행 시험입니다. 두 번째 영상에서는 로봇이 장애물 사이의 빈 공간을 찾아 방향을 정하는 FGM 방식으로 주행합니다.",
          "Our team tested two navigation approaches on indoor courses marked out with boxes and partitions. The first clip shows a Nav2 trial. The second shows the robot steering toward gaps between obstacles using the Follow the Gap Method (FGM)."
        ],
        [],
        false,
        [
          [
            "mobileNav",
            "mobileNav",
            "Nav2 주행 시험",
            "Nav2 trial"
          ],
          [
            "mobileGap",
            "mobileGap",
            "FGM 주행 시험",
            "FGM trial"
          ]
        ]
      ]
    ],
    "menu": [
      "사람 추적 이동로봇",
      "Human-following robot"
    ]
  },
  {
    "id": "printed",
    "group": 1,
    "short": "Humanoid V1",
    "sub": [
      "3D 프린팅",
      "3D printing"
    ],
    "title": [
      "1.3 m 3D 프린팅 휴머노이드",
      "1.3 m 3D-printed humanoid"
    ],
    "date": "2025.03 — 2026.01",
    "cover": ["h246", "printedCAD"],
    "tags": [
      "3D Printing",
      "ROBSTRIDE02"
    ],
    "summary": [
      "1.3 m 휴머노이드의 전신 기구를 설계했습니다. 시험 중 발목 브래킷과 링크 로드가 반복해서 부러져 브래킷을 두껍게 만들고 속이 빈 로드를 알루미늄 중실봉으로 바꿨습니다.",
      "I designed the full mechanical structure of a 1.3 m humanoid. After repeated failures during testing, I thickened the ankle brackets and replaced the hollow linkage rods with solid aluminum rods."
    ],
    "role": [
      "전신 기구 설계, 부품 선정 및 조립 참여",
      "Full-body mechanical design, component selection and assembly"
    ],
    "lead": [
      "3D 프린팅 부품과 알루미늄 프로파일을 조합해 보행과 양팔 동작을 시험할 수 있는 휴머노이드를 만들었습니다. 다리 하나에 고관절 3축, 무릎 1축, 발목 1축을 배치하고 양팔에는 각각 4개의 자유도를 두었습니다.",
      "We built a 1.3 m humanoid from 3D-printed parts and aluminum extrusions to test walking and two-arm manipulation. I designed each leg with three axes at the hip, one at the knee and one at the ankle. Each arm has four degrees of freedom."
    ],
    "sections": [
      [
        [
          "다리 한쪽부터 하체 전체까지",
          "From one leg to a complete lower body"
        ],
        [
          "첫 시험 모델은 흰색 PLA로 출력한 한쪽 다리였습니다. 모터와 링크를 조립해 프레임에 고정한 뒤, 후속 모델에서는 출력 소재를 PLA-CF와 PETG-CF로 바꾸고 양쪽 다리를 골반에 연결했습니다.",
          "I first assembled a single leg from white PLA parts and mounted it on a test frame. For the next build, I switched to PLA-CF and PETG-CF and connected both legs to the pelvis."
        ],
        [
          [
            "h24",
            "초기 시험 모델 · 흰색 PLA",
            "First prototype · white PLA"
          ],
          [
            "h67",
            "골반에 연결한 두 다리 · PLA-CF와 PETG-CF",
            "Both legs attached to the pelvis · PLA-CF and PETG-CF"
          ]
        ],
        false,
        null,
        {
          "title": [
            "단일 다리와 하체 조립 과정",
            "Leg and lower-body assembly"
          ],
          "images": [
            [
              "h17",
              "흰색 PLA 다리 조립체",
              "First leg assembly in white PLA"
            ],
            [
              "h62",
              "소재 변경 후 조립한 다리",
              "Revised leg assembly"
            ],
            [
              "h27",
              "초기 무릎과 링크 연결부",
              "Early knee linkage"
            ],
            [
              "h35",
              "양쪽 다리와 골반의 CAD 모델",
              "CAD model of the legs and pelvis"
            ],
            [
              "h50",
              "관절 하우징과 베어링",
              "Joint housings and bearings"
            ],
            [
              "h65",
              "좌우 다리 조립 과정",
              "Left and right leg assemblies"
            ],
            [
              "legsPair",
              "골반에 연결하기 전의 좌우 다리",
              "Leg assemblies before attachment to the pelvis"
            ],
            [
              "legsOverhead",
              "위에서 본 좌우 관절과 발판 배치",
              "Joint and footplate layout from above"
            ]
          ]
        }
      ],
      [
        [
          "고관절 두 축을 45° 기울인 이유",
          "Why I inclined two hip axes by 45°"
        ],
        [
          "고관절의 롤과 요 동작에서 모터 하나에 토크 부담이 집중되는 것을 줄이고 싶었습니다. 두 ROBSTRIDE02 모터가 각 동작에 함께 기여하도록 롤과 요에 쓰이는 회전축을 각각 45° 기울여 배치했습니다.",
          "I wanted to avoid placing the full torque demand for hip roll or yaw on a single motor. I inclined the two axes by 45° each so that both ROBSTRIDE02 actuators could contribute to either motion."
        ],
        [
          [
            "legAxes",
            "다리의 5개 회전축 · ICROS IDEA 포스터",
            "Five leg axes · ICROS IDEA poster"
          ],
          [
            "h58",
            "기울어진 고관절 모터 조립체",
            "Inclined hip motor assembly"
          ]
        ],
        false,
        null,
        {
          "title": [
            "골반과 고관절 연결부 보기",
            "Pelvis and hip assembly"
          ],
          "images": [
            [
              "h85",
              "골반과 다리의 연결부",
              "Pelvis-to-leg connection"
            ]
          ]
        }
      ],
      [
        [
          "프레임에 고정한 하체의 동작 시험",
          "Lower-body motion tests"
        ],
        [
          "골반을 시험 프레임에 고정한 상태에서 한쪽 다리를 앞으로 뻗고 옆으로 벌리는 동작을 각각 시험했습니다.",
          "With the pelvis secured to a test frame, we moved one leg forward and then tested how it swung out to the side."
        ],
        [],
        false,
        [
          [
            "hipPitch",
            "hipPitch",
            "다리를 앞으로 뻗는 동작",
            "Forward leg swing"
          ],
          [
            "hipSwing",
            "hipSwing",
            "다리를 옆으로 벌리는 동작",
            "Lateral leg swing"
          ]
        ]
      ],
      [
        [
          "반복 파손에 대응한 설계 변경",
          "Redesigning parts after repeated failures"
        ],
        [
          "시험 중 발목 브래킷과 링크 로드가 반복해서 파손됐습니다. 발목 브래킷은 두께를 늘리고 알루미늄 프로파일과 맞닿는 체결면을 넓혔습니다. 링크 로드는 알루미늄 파이프에 직접 체결 구멍을 뚫어 만든 부품이었는데, 알루미늄 중실봉으로 교체한 뒤에는 파손이 재발하지 않았습니다.",
          "The ankle brackets and linkage rods repeatedly broke during testing. I thickened the brackets and widened the mounting surface against the aluminum extrusion. I had made the linkage rods by drilling mounting holes in aluminum tubing. Switching to solid aluminum rods resolved the recurring rod failures."
        ],
        [
          [
            "rodSet",
            "양쪽 다리에 장착할 링크 로드 네 개",
            "Four linkage rods for the two legs"
          ],
          [
            "h83",
            "다리 안쪽의 링크 로드와 체결부",
            "Linkage rod and fasteners inside the leg"
          ]
        ],
        false,
        null,
        {
          "title": [
            "링크 부품과 조립 전 다리",
            "Linkage components and leg assemblies"
          ],
          "images": [
            [
              "h45",
              "조립 전의 링크 부품",
              "Linkage components before assembly"
            ],
            [
              "legsAngle",
              "링크 로드를 장착하기 전의 다리와 발판",
              "Legs and footplates before fitting the linkage rods"
            ]
          ]
        }
      ],
      [
        [
          "상체와 양팔 조립",
          "Torso and arm assembly"
        ],
        [
          "알루미늄 프로파일로 만든 몸통에 양팔을 연결하고, 목에는 스테레오 카메라의 방향을 조절할 수 있는 2자유도 관절을 배치했습니다.",
          "We attached both arms to an aluminum extrusion frame. I designed a two-axis neck so the stereo camera could change its viewing direction."
        ],
        [
          [
            "printedCAD",
            "전신 기구 설계 · CAD",
            "Full-body CAD model"
          ],
          [
            "h246",
            "상체와 하체를 결합한 실물",
            "Assembled humanoid"
          ]
        ],
        false,
        null,
        {
          "title": [
            "팔과 상체 조립 과정",
            "Arm and upper-body assembly"
          ],
          "images": [
            [
              "h157",
              "좌우 팔 조립체",
              "Left and right arm assemblies"
            ],
            [
              "h141",
              "어깨와 몸통 프레임",
              "Shoulders and torso frame"
            ],
            [
              "h198",
              "스테레오 카메라와 목 관절",
              "Stereo camera and neck joint"
            ],
            [
              "h220",
              "시험 프레임에 설치한 전신",
              "Full body on the test frame"
            ],
            [
              "h241",
              "몸통 프레임 내부의 전자부품과 배선",
              "Electronics and wiring inside the torso frame"
            ]
          ]
        }
      ],
      [
        [
          "초기 보행 시험",
          "Early walking trials"
        ],
        [
          "바퀴가 달린 프레임에 로봇을 매달고 한 발씩 내딛는 동작을 시험했습니다. 팀원들이 몸통을 양쪽에서 잡아 주며 발이 바닥에 닿는 모습을 살폈고, 연속으로 걸음을 내딛을 때는 로봇에 맞춰 프레임을 함께 움직였습니다.",
          "We suspended the robot from a wheeled frame to test individual steps. Teammates steadied the torso on both sides while we watched how each foot met the floor. For consecutive steps, we rolled the frame along with the robot."
        ],
        [],
        false,
        [
          ["gaitStep", "gaitStep", "몸통을 지지한 상태에서 발 내딛기", "Taking a step with the torso supported"],
          ["gaitWalk", "gaitWalk", "이동식 프레임과 함께 연속 보행", "Consecutive steps with the rolling frame"]
        ],
        [
          {
            "title": ["시험 준비와 하체 자세 · 사진 2장, 영상 2개", "Test setup and leg posture · 2 photos, 2 videos"],
            "images": [
              ["gaitHarness", "몸통과 프레임을 연결한 지지 끈", "Straps connecting the torso to the frame"],
              ["gaitBody", "정면에서 본 양발의 위치", "Foot placement viewed from the front"]
            ],
            "clips": [
              ["gaitLegs", "gaitLegs", "가까이서 본 무릎과 발목", "Close-up of the knees and ankles"],
              ["gaitSide", "gaitSide", "옆에서 본 무릎 각도와 발판 위치", "Knee bend and foot position from the side"]
            ]
          },
          {
            "title": ["매트 위에서 발 디디기 · 영상 3개", "Stepping on a mat · 3 videos"],
            "clips": [
              ["gaitSetup", "gaitSetup", "몸통을 잡고 자세를 조정하는 과정", "Adjusting the robot’s posture by hand"],
              ["gaitPads", "gaitPads", "매트 위에서 발을 옮기는 모습", "Shifting the feet on the mat"],
              ["gaitMat", "gaitMat", "정면에서 본 발 디딤과 매트의 움직임", "Front view of foot contact and the mat shifting"]
            ]
          },
          {
            "title": ["전신 조립 후 보행 시도 · 사진 2장, 영상 2개", "Full-body walking trials · 2 photos, 2 videos"],
            "images": [
              ["gaitRig", "이동식 프레임에 매단 휴머노이드", "Humanoid suspended from the rolling frame"],
              ["gaitFull", "양팔과 머리를 장착한 전신", "Full assembly with both arms and the head"]
            ],
            "clips": [
              ["gaitAssist", "gaitAssist", "양쪽에서 몸통을 지지한 보행 시도", "Walking trial with support on both sides"],
              ["gaitFrame", "gaitFrame", "정면에서 본 프레임 이동과 발걸음", "Front view of the moving frame and footsteps"]
            ]
          }
        ]
      ],
      [
        [
          "인조잔디 보행과 상자 들기",
          "Walking on artificial turf and lifting a box"
        ],
        [
          "팀원들이 이동식 프레임을 잡고 로봇이 인조잔디 위에서 발을 내딛는 동작을 시험했습니다. 양팔 시험에서는 몸통을 지지한 상태에서 로봇이 상자 양쪽을 끼워 들어 올렸습니다.",
          "Teammates guided a rolling support frame while the robot stepped across artificial turf. In a separate test, we supported the torso while the robot lifted a box between its forearms."
        ],
        [],
        false,
        [
          [
            "walkRig",
            "walkRig",
            "이동식 프레임을 이용한 보행 시험",
            "Walking with a rolling support frame"
          ],
          [
            "boxLift",
            "boxLift",
            "양팔로 상자 들어 올리기",
            "Lifting a box with both arms"
          ]
        ]
      ],
      [
        [
          "2025 SHARE Challenge 최우수상",
          "2025 SHARE Challenge · Top Excellence Award"
        ],
        [
          "2025년 11월, 팀원들과 함께 휴머노이드의 기구 설계를 포스터로 소개하고 이동식 프레임을 이용해 로봇의 동작을 시연했습니다.",
          "In November 2025, our team presented the humanoid’s mechanical design on a poster and demonstrated its movements using a rolling support frame."
        ],
        [
          ["shareDemo", "이동식 프레임을 이용한 현장 시연", "Live demonstration with the rolling frame"],
          ["shareAward", "SHARE Challenge 최우수상을 받은 팀원들", "Our team with the SHARE Challenge award"]
        ],
        false,
        null,
        {
          "title": ["SHARE Challenge 전시와 설계 설명 · 사진 2장", "SHARE Challenge exhibit and presentation · 2 photos"],
          "images": [
            ["humanoidTalk", "포스터로 설명한 휴머노이드의 구조", "Presenting the humanoid’s mechanical design"],
            ["humanoidDisplay", "SHARE Challenge에 전시한 휴머노이드", "Humanoid on display at SHARE Challenge"]
          ]
        }
      ],
      [
        [
          "2026 한국로보컵오픈 휴머노이드 축구 2위",
          "2026 Korea RoboCup Open · 2nd Place in Humanoid Soccer"
        ],
        [
          "2026년 2월, 1.3 m 휴머노이드로 한국로보컵오픈 휴머노이드 축구 Adult Size 부문에 참가했습니다. 팀원들과 경기장 옆에서 로봇을 점검한 뒤 인조잔디 위에 세워 자세를 확인했습니다.",
          "In February 2026, we entered our 1.3 m humanoid in the Adult Size division of the Korea RoboCup Open. We inspected the robot on the sidelines and checked its stance on the artificial turf."
        ],
        [
          ["cupField", "센터서클에서 로봇 자세 확인", "Checking the robot’s stance in the center circle"],
          ["cupCheck", "경기장 옆에서 진행한 로봇 점검", "Inspecting the robot on the sidelines"]
        ],
        false,
        null,
        {
          "title": ["로보컵 경기장과 참가팀 · 사진 2장", "RoboCup field and team · 2 photos"],
          "images": [
            ["cupRobot", "인조잔디 위에서 점검 중인 휴머노이드", "The humanoid during a field check"],
            ["cupTeam", "한국로보컵오픈에 참가한 팀원들과 로봇", "Team members with the robot at the Korea RoboCup Open"]
          ]
        }
      ],
      [
        [
          "ICROS IDEA 경진대회 우수상",
          "Excellence Award at the ICROS IDEA Competition"
        ],
        [
          "2026년 7월, ICROS IDEA 경진대회에서 팀원들과 함께 로봇을 전시하고 설계와 시험 결과를 포스터로 소개했습니다.",
          "In July 2026, our team exhibited the robot and presented its design and test results at the ICROS IDEA Competition."
        ],
        [
          [
            "h263",
            "경진대회에 전시한 휴머노이드",
            "Humanoid on display at the competition"
          ],
          [
            "ideaPoster",
            "팀 출품 포스터 · 3D 프린팅 1.3 m 휴머노이드 플랫폼",
            "Team poster · 1.3 m 3D-printed humanoid platform"
          ]
        ],
        null,
        [
          [
            "icrosIdea",
            "icrosIdea",
            "ICROS 2026 IDEA 출품 영상 · 보행, 공 추적, 상자 들기",
            "ICROS 2026 IDEA competition video · Walking, ball tracking and box lifting",
            true
          ]
        ]
      ]
    ],
    "menu": [
      "3D 프린팅 휴머노이드",
      "3D-printed humanoid"
    ]
  },
  {
    "id": "samsung",
    "title": [
      "삼성전자 산학협력 · 차세대 로봇청소기",
      "Samsung Electronics · Robot vacuum design"
    ],
    "date": "2025.11 — 2026.06",
    "cover": "samsung.png",
    "tags": ["Industry-Academia Collaboration", "Robot Vacuum Cleaner", "기구설계"],
    "summary": [
      "산업디자인학부생 3명과 차세대 로봇청소기를 기획했습니다. 저는 기구설계를 맡고, 시험 장치를 직접 만들어 여러 시제품의 청소 성능을 비교했습니다.",
      "I worked with three industrial design students on a next-generation robot vacuum. I designed mechanisms, built a test rig and compared the cleaning performance of several prototypes."
    ],
    "lead": [
      "한양대학교 ERICA FFD Lab과 삼성전자 CX사업부가 함께 진행한 산학협력 프로젝트입니다. 산업디자인학부생 3명과 로봇공학과 학부생인 제가 한 팀을 이뤘습니다. 산업디자인 전공 교수님의 지도 아래 저희 네 명은 차세대 로봇청소기 콘셉트를 기획하고 제안했습니다.",
      "Hanyang University ERICA’s FFD Lab and Samsung Electronics’ CX Division collaborated on this project. Under the guidance of an industrial design professor, three industrial design undergraduates and I developed a concept for a next-generation robot vacuum. I was the only robotics engineering student on our four-person team."
    ],
    "role": [
      "기구설계와 구현 가능성 검토, 시험 장치 제작 및 시제품 시험",
      "Mechanical engineer · Mechanism design, feasibility assessment, test rig construction and prototype testing"
    ],
    "introPhoto": ["samsungEntrance", "삼성전자 사업장 입구", "Entrance to the Samsung Electronics campus"],
    "sections": [
      [
        ["청소 사각지대와 소음 조사", "Research on cleaning coverage and noise"],
        [
          "저희 팀은 사용자 인터뷰와 제품 후기에서 반복해서 언급된 불편을 정리했습니다. 저는 그중 청소 사각지대와 작동 소음에 주목했습니다. 기존 로봇청소기의 브러시 구조를 비교해 청소 범위를 넓히는 방식을 살펴보고, 소음을 줄이는 데 쓰이는 구조도 조사했습니다.",
          "We reviewed user interviews and product feedback to identify recurring problems during and after cleaning. I compared brush designs to see how existing robot vacuums reach areas they might otherwise miss. I also researched mechanical approaches to reducing operating noise."
        ],
        []
      ],
      [
        ["디자인 아이디어를 기구로 옮기는 과정", "Turning design ideas into mechanisms"],
        [
          "디자인 전공 팀원들과 함께 구상한 기능을 로봇이 수행해야 할 동작으로 나눴습니다. 저는 동작마다 어떤 부품이 어느 방향으로 움직여야 하는지 정리한 뒤, 그 움직임을 만들 수 있도록 부품의 배치와 연결 구조를 설계했습니다.",
          "As we developed ideas together, I broke each feature down into the movements the robot would need to make. I identified the parts required for each movement and designed how they would fit together and interact."
        ],
        []
      ],
      [
        ["시제품을 같은 조건에서 비교하기 위한 시험 장치", "Building a test rig for consistent comparisons"],
        [
          "초기 시험에서는 시제품을 손으로 움직일 때마다 누르는 힘과 이동 속도가 달라졌습니다. 이 때문에 설계 차이가 청소 성능에 미치는 영향을 판단하기 어려웠습니다. 저는 이런 편차를 줄이기 위해 시험 장치를 직접 제작하고, 같은 조건에서 여러 시제품의 청소 성능을 비교했습니다.",
          "When we moved the prototypes by hand, the pressure and speed varied from one pass to the next. That made it hard to tell whether differences in the residue left on the floor came from the design or the way we ran the test. I built a test rig to reduce that variation and ran the tests to compare the prototypes."
        ],
        []
      ],
      [
        ["시험 결과를 반영한 설계 선택", "Using test results to narrow down the designs"],
        [
          "팀은 초기 시험에서 청소 성능이 좋았던 설계안을 추려 바닥에 말라붙은 얼룩도 지울 수 있는지 시험했습니다. 얼룩이 얼마나 남았는지, 바닥에서 떼어 낸 오염물이 제대로 회수되는지 살펴봤습니다. 이 결과를 바탕으로 최종 제안에 담을 설계 방향을 정했습니다.",
          "We selected the designs that cleaned well in the initial tests and tested them again on dried-on stains. We checked both what remained on the floor and whether the prototype collected the material it removed. These observations guided the design direction we presented."
        ],
        []
      ]
    ],
    "disclosure": [
      "협력 과제의 기밀 유지를 위해 세부 콘셉트, 설계 도면과 시험 자료는 공개하지 않습니다.",
      "To protect confidential project information, I have omitted specific concepts, engineering drawings and test materials."
    ]
  },
  {
    "id": "gripper",
    "group": 2,
    "short": "Gripper",
    "sub": [
      "교체형 평행 팁",
      "Parallel fingertips"
    ],
    "title": [
      "교체형 팁 다용도 그리퍼",
      "Parallel gripper with swappable tips"
    ],
    "date": "2026.09 — 2026.12",
    "cover": ["open", "grip"],
    "tags": [
      "Grasping",
      "Prototyping"
    ],
    "summary": [
      "파지면이 평행하게 움직이는 교체형 팁 그리퍼를 설계했습니다. ALICE-M1에 장착해 세워진 캔과 누워 있는 캔을 집어 옮겼습니다.",
      "I designed a parallel gripper with replaceable fingertips. We mounted it on ALICE-M1 to pick up and move both upright and horizontal cans."
    ],
    "role": [
      "그리퍼 기구 설계, 시제품 제작·조립 및 파지 시험 참여",
      "Gripper design, prototype fabrication, assembly and grasp testing"
    ],
    "lead": [
      "좁은 공간에서 물체를 집기 위해 그리퍼의 외곽 폭을 줄이고, 두 팁이 열리고 닫히는 동안 파지면이 평행을 유지하도록 링크를 설계했습니다. 완성한 그리퍼를 ALICE-M1의 양팔에 장착해 캔을 집어 옮기는 시험을 진행했습니다.",
      "I designed a compact linkage that keeps the gripping faces parallel as the fingers open and close in tight spaces. We fitted a gripper to each arm of ALICE-M1 and tested the robot’s ability to pick up and move cans."
    ],
    "sections": [
      [
        [
          "평행 개폐와 파지 범위",
          "Parallel motion and opening range"
        ],
        [
          "두 파지면 사이의 간격은 34~112 mm이고, 닫았을 때 그리퍼 전체 폭은 약 76.5 mm입니다. 3D 프린팅 부품의 강도를 확보하기 위해 이 폭 안에서 본체와 링크를 최대한 두껍게 설계하고 부품 수를 줄였습니다.",
          "The gap between the gripping faces ranges from 34 to 112 mm. The closed gripper is about 76.5 mm wide overall. To strengthen the 3D-printed parts, I reduced the part count and made the housing and links as thick as the available space allowed."
        ],
        [
          [
            "open",
            "열린 상태 · 파지면 간격 112 mm",
            "Open · 112 mm between faces"
          ],
          [
            "closed",
            "닫힌 상태 · 파지면 간격 34 mm",
            "Closed · 34 mm between faces"
          ]
        ],
        false,
        null,
        {
          "title": ["그리퍼 설계 모델과 시제품 상세", "Gripper models and prototype details"],
          "images": [
            ["grip", "그리퍼 전체 조립 모델", "Full gripper assembly"],
            ["tips", "팁 홀더와 링크 배치", "Fingertip holders and links"],
            ["gripAngle", "팁과 홀더의 연결부", "Fingertip and holder interface"],
            ["gripOverhead", "정면에서 본 크랭크와 가이드 링크", "Front view of the crank and guide links"]
          ]
        }
      ],
      [
        [
          "베벨기어와 링크 구동 구조",
          "Bevel gears and linkage"
        ],
        [
          "모터의 회전은 기어비가 1:1인 베벨기어를 거쳐 크랭크로 전달됩니다. 크랭크가 회전하면 본체와 팁 홀더를 잇는 가이드 링크가 홀더의 방향을 일정하게 유지합니다.",
          "A pair of bevel gears with a 1:1 ratio transfers motor rotation to the cranks. As the cranks turn, guide links between the housing and the fingertip holders keep the two gripping faces parallel."
        ],
        [
          ["gripAssembly", "왼쪽부터 모터와 입력 기어, 본체, 구동부, 팁 홀더, 교체형 팁", "From left to right, motor and input gear, housing, drive assembly, holders and fingertips"]
        ],
        false,
        null,
        {
          "title": ["구동부와 가이드 링크 분해도", "Exploded views of the drive and guide link"],
          "images": [
            ["gripCrank", "본체 양쪽에 6707 베어링을 하나씩 넣고, M3 나사 4개로 크랭크를 출력 기어에 고정했습니다.", "A 6707 bearing sits on each side of the housing. Four M3 screws secure the crank to the output gear."],
            ["gripGuide", "가이드 링크 양 끝에 소형 베어링을 각각 2개씩 넣고 M4 볼트와 너트로 체결했습니다.", "Each end of the guide link houses two small bearings and uses an M4 bolt and nut."]
          ]
        }
      ],
      [
        ["교체형 팁과 ALICE-M1 장착", "Replaceable fingertips on ALICE-M1"],
        [
          "카메라 영상에서 팁의 위치를 쉽게 구분할 수 있도록 길이 100 mm의 팁만 초록색으로 출력했습니다. 나사 두 개를 풀면 본체를 분해하지 않고 물체의 형상에 맞는 팁으로 교체할 수 있습니다.",
          "I printed the 100 mm fingertips in green so they would stand out in the camera feed. Removing two screws lets the user fit tips shaped for a different object without disassembling the gripper."
        ],
        [
          ["gripAlice", "ALICE-M1의 양팔 끝에 장착한 그리퍼", "Grippers mounted on both arms of ALICE-M1"]
        ]
      ],
      [
        ["캔 파지 및 이송 시험", "Can pick-and-place tests"],
        [
          "팀원들과 함께 캔을 세워 두거나 옆으로 눕혀 놓고 파지를 시험했습니다. 두 경우 모두 ALICE-M1의 오른팔로 캔을 집어 노란색 상자에 옮겼습니다.",
          "We tested the gripper with a can standing upright and another lying on its side. In both trials, ALICE-M1 used its right arm to pick up the can and place it in the yellow bin."
        ],
        [],
        false,
        [
          ["gripUpright", "gripUpright", "세워진 캔 집기", "Picking up an upright can"],
          ["gripLying", "gripLying", "누워 있는 캔 집기", "Picking up a can lying on its side"]
        ],
        {
          "title": ["팀 시연 · 로봇 카메라에서 본 파지 과정", "Team demo · Grasping from the robot’s perspective"],
          "clips": [
            ["gripMask", "gripMask", "카메라 원본과 물체 분할 마스크 비교 · 5배속", "Camera feed and segmentation mask · 5× speed"]
          ]
        }
      ]
    ],
    "menu": [
      "다용도 그리퍼",
      "Parallel gripper"
    ]
  },
  {
    "id": "aluminum",
    "group": 1,
    "short": "Humanoid V2",
    "sub": [
      "알루미늄 프레임",
      "Aluminum frame"
    ],
    "title": [
      "2세대 알루미늄 휴머노이드",
      "Second-generation humanoid"
    ],
    "date": "2026.08 —",
    "ongoing": true,
    "cover": ["legs", "v2"],
    "tags": [
      "2-DOF Ankle",
      "Parallel Linkage"
    ],
    "summary": [
      "1.3 m 플랫폼의 프레임을 알루미늄 가공 구조로 바꾸고, 발목에 롤 자유도를 추가했습니다.",
      "I redesigned the 1.3 m platform for a machined aluminum frame and added ankle roll."
    ],
    "role": [
      "전신 기구설계 및 하체 조립",
      "Full-body mechanical design and lower-body assembly"
    ],
    "lead": [
      "기존 키를 유지하면서 3D 프린팅 부품을 알루미늄 가공 부품으로 전환하는 프로젝트입니다. 현재 하체를 조립하고 있으며, 상체는 설계에 앞서 구조와 부품을 조사하고 있습니다.",
      "The new design retains the original height while moving from printed parts to machined aluminum. Lower-body assembly is underway, and I am researching structures and components for the upper body."
    ],
    "sections": [
      [
        [
          "앞뒤와 좌우로 기울어지는 발목",
          "Adding a second axis to the ankle"
        ],
        [
          "이전 로봇은 발목을 앞뒤로만 움직일 수 있었습니다. 이번에는 두 구동기와 병렬 링크를 이용해 발을 좌우로도 기울일 수 있도록 설계했습니다.",
          "The original ankle could pitch forward and back. A pair of actuators and a parallel linkage now allow the foot to roll from side to side as well."
        ],
        [
          [
            "legs",
            "하체 전체 설계",
            "Lower-body assembly"
          ],
          [
            "pitch",
            "발목 피치 설계",
            "Ankle pitch"
          ],
          [
            "roll",
            "발목 롤 설계",
            "Ankle roll"
          ]
        ]
      ],
      [
        [
          "하체의 모터 배치",
          "Actuator layout"
        ],
        [
          "발목을 구동하는 모터는 발목보다 위쪽에 배치하고 링크로 발과 연결했습니다. 아래 모델은 무릎을 굽혔을 때의 모터와 링크 위치를 보여줍니다.",
          "I mounted the ankle actuators above the joint and linked them to the foot. The side view shows how the motors and links fit with the knee bent."
        ],
        [
          [
            "v2",
            "무릎을 굽힌 자세의 측면 CAD",
            "Side view with the knee flexed"
          ]
        ]
      ]
    ],
    "menu": [
      "알루미늄 휴머노이드",
      "Aluminum humanoid"
    ]
  }
];
