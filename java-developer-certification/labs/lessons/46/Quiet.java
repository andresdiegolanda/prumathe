import java.io.IOException;
import java.io.PrintWriter;
import java.io.Writer;

public class Quiet {
  static class Broken extends Writer {
    @Override public void write(char[] c, int from, int n) throws IOException { throw new IOException("disk full"); }
    @Override public void flush() { }
    @Override public void close() { }
  }

  public static void main(String[] args) throws IOException {
    var quiet = new PrintWriter(new Broken());
    quiet.println("sol");
    System.out.println("PrintWriter says nothing; checkError: " + quiet.checkError());
    new Broken().write("sol");
  }
}
