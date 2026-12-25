import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class Records {
  record Point(int x, int y) implements Serializable {
    Point {
      System.out.println("  constructor with " + x + ", " + y);
    }
  }

  public static void main(String[] args) throws IOException, ClassNotFoundException {
    System.out.println("new");
    Point p = new Point(3, 4);
    var bytes = new ByteArrayOutputStream();
    try (var out = new ObjectOutputStream(bytes)) {
      out.writeObject(p);
    }
    System.out.println("read");
    try (var in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {
      Object back = in.readObject();
      System.out.println(back.equals(p) + " " + (back == p));
    }
  }
}
