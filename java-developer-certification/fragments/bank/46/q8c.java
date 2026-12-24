import java.io.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var to = new StringWriter();
    var out = new BufferedWriter(to);
    out.write("sol");
    out.newLine();
    System.out.println(to);
  }
}
