import java.io.*;

class Garden { int trees = 3; }

public class HouseField
    implements Serializable {
  Garden garden = new Garden();
  public static void main(String[] args)
      throws Exception {
    var house = new HouseField();
    var out = new ByteArrayOutputStream();
    new ObjectOutputStream(out)
        .writeObject(house);
    System.out.println("sent");
  }
}
