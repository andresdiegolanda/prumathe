import java.io.*;
public class KeyWhole
    implements Serializable {
  int number = 5;
  int pin = 1234;
  static int made = 1;
  public static void main(String[] args)
      throws Exception {
    var card = new KeyWhole();
    var out = new ByteArrayOutputStream();
    new ObjectOutputStream(out)
        .writeObject(card);
    made = 9;
    var in = new ByteArrayInputStream(
        out.toByteArray());
    var back = new ObjectInputStream(in)
        .readObject(); } }
