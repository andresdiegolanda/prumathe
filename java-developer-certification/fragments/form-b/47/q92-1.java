import java.io.*;
record Fee(int cents)
    implements Serializable {
  Fee { cents = cents + 1; } }
public class Main {
  public static void main(String[] args)
      throws Exception {
    var a = new Fee(1);
    var b = new ByteArrayOutputStream();
    var out = new ObjectOutputStream(b);
    out.writeObject(a); out.close();
    var in = new ObjectInputStream(
        new ByteArrayInputStream(
            b.toByteArray()));
    var c = (Fee) in.readObject();
    System.out.println(a.cents() + " "
        + c.cents()); } }
