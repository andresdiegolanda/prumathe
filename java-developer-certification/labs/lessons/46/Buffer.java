import java.io.BufferedOutputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;

public class Buffer {
  public static void main(String[] args) throws IOException {
    var inside = new ByteArrayOutputStream();
    var outside = new BufferedOutputStream(inside);
    outside.write(65);
    System.out.println("after write: " + inside.size());
    outside.flush();
    System.out.println("after flush: " + inside.size());
    outside.write(66);
    outside.close();
    System.out.println("after close: " + inside.size());
  }
}
