import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class Parent {
  static class Plain {
    int level = 1;
    Plain() { System.out.println("  Plain()"); }
  }

  static class Middle extends Plain implements Serializable {
    int size = 1;
    Middle() { System.out.println("  Middle()"); }
  }

  public static void main(String[] args) throws IOException, ClassNotFoundException {
    System.out.println("new");
    Middle m = new Middle();
    m.level = 5;
    m.size = 5;
    var bytes = new ByteArrayOutputStream();
    new ObjectOutputStream(bytes).writeObject(m);
    System.out.println("read");
    Middle back = (Middle) new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray())).readObject();
    System.out.println("level " + back.level + ", size " + back.size);
  }
}
