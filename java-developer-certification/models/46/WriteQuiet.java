import java.io.*;

public class WriteQuiet {
  public static void main(String[] args)
      throws IOException {
    var file = new FileWriter("out.txt");
    var out = new PrintWriter(file);
    file.close();
    out.println("sol");
    out.flush();
    System.out.println(out.checkError());
  }
}
