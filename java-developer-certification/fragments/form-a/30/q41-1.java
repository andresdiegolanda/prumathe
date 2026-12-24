import java.io.*;
public class Main {
  public static void main(String[] args)
      throws IOException {
    try { open(); }
    catch (Exception e) { throw e; }
    try { open(); } catch (Exception e) {
      e = new EOFException();
      throw e;
    }
    try { open(); } catch (Exception e) {
      Exception x = e;
      throw x;
    }
  }
  static void open() throws IOException {}
}
