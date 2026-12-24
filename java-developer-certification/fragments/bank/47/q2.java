import java.io.*;
import java.util.*;
public class Main
    implements Serializable {
  // here
  public static void main(String[] args)
      throws Exception {
    var m = new Main();
    var b = new ByteArrayOutputStream();
    var out = new ObjectOutputStream(b);
    out.writeObject(m);
    System.out.println("sent");
  }
}
