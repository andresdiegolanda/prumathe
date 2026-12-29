/* The six scripts of Kafka that lesson 31 draws: what each one is for, an example, the operation of
   the Admin client that does the same, and its text. The text is the one of the image
   apache/kafka:4.4.0, without its license header; `node scripts/test-labs.mjs scripts` compares them.
   use is the line of the drawing; about is what the detail says when the box is clicked; how is
   what the example does; admin are methods of org.apache.kafka.clients.admin.Admin; cls is the
   class that the script starts. */
window.KAFKA_SCRIPTS = (() => {
  const B = (en, es) => ({ en, es });
  const RUN = (cls, heap = '') => heap + 'exec $(dirname $0)/kafka-run-class.sh org.apache.kafka.tools.' + cls + ' "$@"';
  const HEAP = 'if [ "x$KAFKA_HEAP_OPTS" = "x" ]; then\n    export KAFKA_HEAP_OPTS="-Xmx512M"\nfi\n';
  const at = 'docker compose exec kafka1 /opt/kafka/bin/';
  return {
    topics: {
      name: 'kafka-topics.sh',
      use: B('create, see, grow and delete topics', 'crear, ver, agrandar y borrar tópicos'),
      about: B('Creates, describes, lists, grows and deletes topics. You use it to prepare a topic, and to see where its partitions are and whether their replicas are up to date.', 'Crea, describe, lista, agranda y borra tópicos. Lo usás para preparar un tópico, y para ver dónde están sus particiones y si sus réplicas están al día.'),
      how: B('It shows the leader, the replicas and the ISR of each partition of lab31.', 'Muestra el líder, las réplicas y el ISR de cada partición de lab31.'),
      example: at + 'kafka-topics.sh --bootstrap-server kafka1:9092 --describe --topic lab31',
      admin: ['createTopics', 'describeTopics', 'listTopics', 'createPartitions', 'deleteTopics'],
      cls: 'TopicCommand',
      text: RUN('TopicCommand'),
    },
    configs: {
      name: 'kafka-configs.sh',
      use: B('see and change settings', 'ver y cambiar opciones'),
      about: B('Shows and changes the settings of a topic, a broker or a client. You use it, for example, to change how long a topic keeps its records.', 'Muestra y cambia las opciones de un tópico, un broker o un cliente. Lo usás, por ejemplo, para cambiar cuánto tiempo guarda sus mensajes un tópico.'),
      how: B('It makes lab31, and no other topic, keep its records for one hour.', 'Hace que lab31, y ningún otro tópico, guarde sus mensajes durante una hora.'),
      example: at + 'kafka-configs.sh --bootstrap-server kafka1:9092 --entity-type topics --entity-name lab31 --alter --add-config retention.ms=3600000',
      admin: ['describeConfigs', 'incrementalAlterConfigs'],
      cls: 'ConfigCommand',
      text: RUN('ConfigCommand'),
    },
    groups: {
      name: 'kafka-consumer-groups.sh',
      use: B('see the lag and move bookmarks', 'ver el lag y mover señaladores'),
      about: B('Lists the consumer groups and, for each one, shows how far it read and its lag, moves its bookmarks or deletes it. It is the first thing to look at when someone says that the orders are late.', 'Lista los consumer groups y, de cada uno, muestra hasta dónde leyó y su lag, mueve sus señaladores o lo borra. Es lo primero que se mira cuando alguien dice que los pedidos tardan.'),
      how: B('It shows, for each partition, the committed offset of the group, the end of the log and the lag.', 'Muestra, por cada partición, el committed offset del grupo, el final del log y el lag.'),
      example: at + 'kafka-consumer-groups.sh --bootstrap-server kafka1:9092 --describe --group cli-readers',
      admin: ['listGroups', 'describeConsumerGroups', 'listConsumerGroupOffsets', 'alterConsumerGroupOffsets', 'deleteConsumerGroups'],
      cls: 'consumer.group.ConsumerGroupCommand',
      text: RUN('consumer.group.ConsumerGroupCommand'),
    },
    acls: {
      name: 'kafka-acls.sh',
      use: B('give, see and take away permissions', 'dar, ver y quitar permisos'),
      about: B('Gives, lists and takes away permissions: who can read or write, and where. You use it when a new application needs to read a topic, or when one has to stop.', 'Da, lista y quita permisos: quién puede leer o escribir, y dónde. Lo usás cuando una aplicación nueva necesita leer un tópico, o cuando otra tiene que dejar de hacerlo.'),
      how: B('It lets cashier write to orders. It is only an example: the cluster of this lab checks no permissions. The ones of lesson 28 are given from Java.', 'Deja que cashier escriba en orders. Es solo un ejemplo: el clúster de este laboratorio no revisa permisos. Los de la lección 28 se dan desde Java.'),
      example: 'kafka-acls.sh --bootstrap-server broker:9092 --add --allow-principal User:cashier --operation Write --topic orders',
      admin: ['createAcls', 'describeAcls', 'deleteAcls'],
      cls: 'AclCommand',
      text: RUN('AclCommand'),
    },
    cprod: {
      name: 'kafka-console-producer.sh',
      use: B('write records by hand', 'escribir mensajes a mano'),
      about: B('Writes a record for each line you type. You use it to try something quickly, without writing a program.', 'Escribe un mensaje por cada línea que tipeás. Lo usás para probar algo rápido, sin escribir un programa.'),
      how: B('It waits for lines and sends each one to lab31. Ctrl+C ends it.', 'Espera líneas y manda cada una a lab31. Ctrl+C lo termina.'),
      example: at + 'kafka-console-producer.sh --bootstrap-server kafka1:9092 --topic lab31',
      client: 'KafkaProducer',
      cls: 'ConsoleProducer',
      text: RUN('ConsoleProducer', HEAP),
    },
    ccons: {
      name: 'kafka-console-consumer.sh',
      use: B('read records in the terminal', 'leer mensajes en la terminal'),
      about: B('Reads a topic and prints its records in the terminal. You use it to see what is arriving.', 'Lee un tópico e imprime sus mensajes en la terminal. Lo usás para ver qué está llegando.'),
      how: B('It reads three records of lab31 from the beginning, showing the key, and ends.', 'Lee tres mensajes de lab31 desde el principio, mostrando la clave, y termina.'),
      example: at + 'kafka-console-consumer.sh --bootstrap-server kafka1:9092 --topic lab31 --from-beginning --max-messages 3 --formatter-property print.key=true',
      client: 'KafkaConsumer',
      cls: 'consumer.ConsoleConsumer',
      text: RUN('consumer.ConsoleConsumer', HEAP),
    },
  };
})();
