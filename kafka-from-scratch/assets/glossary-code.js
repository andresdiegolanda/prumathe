/* Written by scripts/glossary-examples/GlossaryExamples.java, which runs each example: do not edit. */
window.KAFKA_GLOSSARY_CODE = {
  "fn-stream": {
    "code": "KStream<String, Order> orders =\n    builder.stream(\"orders\");",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})"],
    "out": ["(o1, {ana, 20})", "(o2, {luis, 80})"]
  },
  "fn-table": {
    "code": "KTable<String, String> customers =\n    builder.table(\"customers\");",
    "in": ["(c1, Ana)", "(c2, Luis)", "(c1, Ana María)"],
    "table": ["c1 = Ana María", "c2 = Luis"]
  },
  "fn-global-table": {
    "code": "GlobalKTable<String, String> countries =\n    builder.globalTable(\"countries\");\n\nvar named = visits.join(countries,\n    (user, code) -> code,\n    (code, name) -> name);",
    "in": ["countries  (UY, Uruguay)", "visits  (ana, UY)"],
    "out": ["(ana, Uruguay)"]
  },
  "fn-filter": {
    "code": "orders.filter((id, order) ->\n    order.total() > 50)",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})"],
    "out": ["(o2, {luis, 80})"]
  },
  "fn-map": {
    "code": "orders.map((id, order) ->\n    KeyValue.pair(\n        order.customer(), order.total()))",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})"],
    "out": ["(ana, 20)", "(luis, 80)"]
  },
  "fn-map-values": {
    "code": "orders.mapValues(order -> order.total())",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})"],
    "out": ["(o1, 20)", "(o2, 80)"]
  },
  "fn-flat-map": {
    "code": "dishes.flatMap((id, list) ->\n    Arrays.stream(list.split(\", \"))\n      .map(d -> KeyValue.pair(d, id))\n      .toList())",
    "in": ["(o1, soup, bread)", "(o2, tea)"],
    "out": ["(soup, o1)", "(bread, o1)", "(tea, o2)"]
  },
  "fn-select-key": {
    "code": "orders.selectKey((id, order) ->\n    order.customer())",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})"],
    "out": ["(ana, {ana, 20})", "(luis, {luis, 80})"]
  },
  "fn-peek": {
    "code": "orders.peek((id, order) ->\n    log.info(\"read {}\", id))",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})"],
    "out": ["log: read o1", "(o1, {ana, 20})", "log: read o2", "(o2, {luis, 80})"]
  },
  "fn-foreach": {
    "code": "orders.foreach((id, order) ->\n    log.info(\"read {}\", id));",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})"],
    "out": ["log: read o1", "log: read o2"]
  },
  "fn-merge": {
    "code": "web.merge(phone)",
    "in": ["web  (o1, web)", "phone  (o2, phone)"],
    "out": ["(o1, web)", "(o2, phone)"]
  },
  "fn-split": {
    "code": "var parts = orders.split(Named.as(\"to-\"))\n    .branch(\n        (id, order) -> order.total() > 50,\n        Branched.as(\"big\"))\n    .defaultBranch(Branched.as(\"small\"));",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})"],
    "out": ["to-small  (o1, {ana, 20})", "to-big  (o2, {luis, 80})"]
  },
  "fn-repartition": {
    "code": "orders.repartition(Repartitioned\n    .<String, Order>as(\"by-customer\")\n    .withNumberOfPartitions(6))",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})"],
    "out": ["(ana, {ana, 20})", "(luis, {luis, 80})"]
  },
  "fn-group-by-key": {
    "code": "clicks.groupByKey()\n    .count()",
    "in": ["(ana, home)", "(ana, menu)", "(luis, home)"],
    "out": ["(ana, 1)", "(ana, 2)", "(luis, 1)"]
  },
  "fn-group-by": {
    "code": "orders.groupBy((id, order) ->\n        order.customer())\n    .count()",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})", "(o3, {ana, 50})"],
    "out": ["(ana, 1)", "(luis, 1)", "(ana, 2)"]
  },
  "fn-count": {
    "code": "KTable<String, Long> perUser =\n    clicks.groupByKey().count();",
    "in": ["(ana, home)", "(luis, home)", "(ana, menu)"],
    "table": ["ana = 2", "luis = 1"]
  },
  "reduce": {
    "code": "amounts.groupByKey(Grouped.with(\n        Serdes.String(), Serdes.Integer()))\n    .reduce((sum, n) -> sum + n)",
    "in": ["(ana, 20)", "(ana, 50)"],
    "out": ["(ana, 20)", "(ana, 70)"]
  },
  "aggregate": {
    "code": "byCustomer.aggregate(\n    () -> 0,\n    (customer, order, sum) ->\n        sum + order.total(),\n    Materialized.with(\n        Serdes.String(), Serdes.Integer()))",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})", "(o3, {ana, 50})"],
    "out": ["(ana, 20)", "(luis, 80)", "(ana, 70)"]
  },
  "fn-windowed-by": {
    "code": "clicks.groupByKey()\n    .windowedBy(TimeWindows\n        .ofSizeWithNoGrace(\n            Duration.ofHours(1)))\n    .count()",
    "in": ["10:05  (ana, home)", "10:40  (ana, menu)", "11:10  (ana, home)"],
    "out": ["(ana at 10:00, 1)", "(ana at 10:00, 2)", "(ana at 11:00, 1)"]
  },
  "fn-suppress": {
    "code": "perHour.suppress(\n    Suppressed.untilWindowCloses(\n        BufferConfig.unbounded()))",
    "in": ["10:05  (ana, home)", "10:40  (ana, menu)", "11:10  (ana, home)"],
    "out": ["(ana at 10:00, 2)"]
  },
  "join": {
    "code": "carts.join(customers,\n    (cart, name) -> name + \": \" + cart)",
    "in": ["customers  (c1, Ana)", "carts  (c1, soup)", "carts  (c9, tea)"],
    "out": ["(c1, Ana: soup)"]
  },
  "fn-left-join": {
    "code": "carts.leftJoin(customers,\n    (cart, name) -> name + \": \" + cart)",
    "in": ["customers  (c1, Ana)", "carts  (c1, soup)", "carts  (c9, tea)"],
    "out": ["(c1, Ana: soup)", "(c9, null: tea)"]
  },
  "fn-to-stream": {
    "code": "KStream<String, Long> changes =\n    perUser.toStream();",
    "in": ["(ana, home)", "(ana, menu)"],
    "out": ["(ana, 1)", "(ana, 2)"]
  },
  "fn-to-table": {
    "code": "KTable<String, String> current =\n    prices.toTable();",
    "in": ["(soup, 8)", "(tea, 3)", "(soup, 9)"],
    "table": ["soup = 9", "tea = 3"]
  },
  "fn-to": {
    "code": "orders.filter((id, order) ->\n        order.total() > 50)\n    .to(\"big-orders\");",
    "in": ["(o1, {ana, 20})", "(o2, {luis, 80})"],
    "out": ["big-orders  (o2, {luis, 80})"]
  }
};
