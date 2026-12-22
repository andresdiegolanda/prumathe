import java.io.*;
public class TripTwice
    implements Serializable {
  int[] go = {7, 14}, back = go;
  public static void main(String[] args)
      throws Exception {
    var trip = new TripTwice();
    var out = new ByteArrayOutputStream();
    new ObjectOutputStream(out)
        .writeObject(trip);
    var in = new ByteArrayInputStream(
        out.toByteArray());
    var t = (TripTwice) new
      ObjectInputStream(in).readObject();
    System.out.println(t.go == t.back);
  }
}
