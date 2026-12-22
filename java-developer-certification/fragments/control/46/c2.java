import java.io.*;

public class Main {
  static class Pipe
      extends ByteArrayInputStream {
    Pipe() { super(new byte[3]); }
    @Override public void close() {
      System.out.println("closed");
    }
  }
  public static void main(String[] args)
      throws IOException {
    var in = new BufferedInputStream(
        new Pipe());
    in.close();
    System.out.println("end");
  }
}
