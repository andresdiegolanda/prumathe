import java.io.*;
class Base implements Serializable {
  int floor = 1; }
public class HouseWhole extends Base {
  int doors = 2;
  public static void main(String[] args)
      throws Exception {
    var house = new HouseWhole();
    house.floor = 5;
    house.doors = 6;
    var out = new ByteArrayOutputStream();
    var o = new ObjectOutputStream(out);
    o.writeObject(house); o.close();
    var in = new ByteArrayInputStream(
        out.toByteArray());
    var back = new ObjectInputStream(in)
        .readObject(); } }
