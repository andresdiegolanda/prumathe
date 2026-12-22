import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class Fields implements Serializable {
  static int made = 1;
  String user = "ana";
  transient String password = "secret";
  transient int visits = 7;

  public static void main(String[] args) throws IOException, ClassNotFoundException {
    try (var out = new ObjectOutputStream(new FileOutputStream("fields.ser"))) {
      out.writeObject(new Fields());
    }
    made = 9;
    try (var in = new ObjectInputStream(new FileInputStream("fields.ser"))) {
      Fields back = (Fields) in.readObject();
      System.out.println(back.user + " " + back.password + " " + back.visits + " " + made);
    }
  }
}
