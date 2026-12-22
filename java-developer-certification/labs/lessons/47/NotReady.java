import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class NotReady implements Serializable {
  static class Engine { }

  String name = "car";
  Engine engine;

  public static void main(String[] args) throws IOException {
    var out = new ObjectOutputStream(new ByteArrayOutputStream());
    NotReady car = new NotReady();
    out.writeObject(car);
    System.out.println("with no engine, it travels");
    car = new NotReady();
    car.engine = new Engine();
    out.writeObject(car);
  }
}
