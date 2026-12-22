import java.io.*;

public class Write {
  public static void main(String[] args)
      throws IOException {
    var file = new FileWriter("out.txt");
    var out = new BufferedWriter(file);
    out.write("sol");
    out.flush();
    out.write(" y luna");
    out.close();
  }
}
