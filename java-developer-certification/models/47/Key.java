import java.io.*;
public class Key implements Serializable {
  int number = 5;
  transient int pin = 1234;
  static int made = 1;
  public static void main(String[] args)
      throws Exception {
    var card = new Key();
    var out = new ByteArrayOutputStream();
    var o = new ObjectOutputStream(out);
    o.writeObject(card); o.close();
    made = 9;
    var back = new ObjectInputStream(
        new ByteArrayInputStream(
            out.toByteArray()))
        .readObject(); } }
