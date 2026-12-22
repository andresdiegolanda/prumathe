import java.io.*;

public class WriteForget {
  public static void main(String[] args)
      throws IOException {
    var file = new FileWriter("out.txt");
    var out = new BufferedWriter(file);
    out.write("sol");
    System.out.println("end");
  }
}
