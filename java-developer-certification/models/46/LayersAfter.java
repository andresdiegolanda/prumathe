import java.io.*;

public class LayersAfter {
  public static void main(String[] args)
      throws IOException {
    var in = new FileInputStream("t.txt");
    var ch = new InputStreamReader(in);
    var lines = new BufferedReader(ch);
    in.close();
    String line = lines.readLine();
    System.out.println(line);
  }
}
