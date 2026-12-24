import java.io.*;
public class InTheBuffer {
  public static void main(String[] args)
      throws Exception {
    var to = new StringWriter();
    var out = new BufferedWriter(to);
    out.write("sol");
    System.out.println("[" + to + "]");
    out.close();
    System.out.println("[" + to + "]");
  }
}
