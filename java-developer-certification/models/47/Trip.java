import java.io.*;
public class Trip
    implements Serializable {
  int[] days = {7, 14};
  public static void main(String[] args)
      throws Exception {
    var trip = new Trip();
    var out = new ByteArrayOutputStream();
    new ObjectOutputStream(out)
        .writeObject(trip);
    var in = new ByteArrayInputStream(
        out.toByteArray());
    var back = new ObjectInputStream(in)
        .readObject();
    System.out.println(back == trip);
  }
}
