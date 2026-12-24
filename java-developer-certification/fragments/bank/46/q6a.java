import java.io.*;
public class Main {
  static class Src extends InputStream {
    public int read() { return -1; }
    @Override public void close() {
      System.out.println("closed");
    }
  }
  public static void main(String[] args)
      throws Exception {
    var in = new Src();
    try (
        var b = new StringReader("src")) {
      System.out.print("body ");
    }
  }
}
