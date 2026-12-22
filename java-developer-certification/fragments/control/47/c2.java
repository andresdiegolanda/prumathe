import java.io.*;

public class Main
    implements Serializable {
  static class Key { }
  Key key = new Key();
  public static void main(String[] args)
      throws IOException {
    var out = new ObjectOutputStream(
        new ByteArrayOutputStream());
    out.writeObject(new Main());
    System.out.println("sent");
  }
}
