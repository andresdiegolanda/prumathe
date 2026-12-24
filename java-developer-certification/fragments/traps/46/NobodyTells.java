import java.io.*;
public class NobodyTells {
  public static void main(String[] args) {
    var out = new PrintWriter(
        new PipedWriter());
    out.println("sol");
    System.out.println("no exception");
    System.out.println(out.checkError());
  }
}
