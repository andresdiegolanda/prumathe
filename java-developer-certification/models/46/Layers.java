import java.io.*;

public class Layers {
  public static void main(String[] args)
      throws IOException {
    var in = new FileInputStream("t.txt");
    var ch = new InputStreamReader(in);
    var lines = new BufferedReader(ch);
    String line = lines.readLine();
    System.out.println(line);
    lines.close();
  }
}
