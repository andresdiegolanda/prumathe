import java.io.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var in = new BufferedReader(
        new StringReader("s1\ns2\ns3"));
    while (in.readLine() != null) {
      System.out.print(
          in.readLine() + " ");
    }
    System.out.println("end");
  }
}
