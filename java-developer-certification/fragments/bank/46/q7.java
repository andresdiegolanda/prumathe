import java.io.*;
public class Main {
  public static void main(String[] args) {
    var to = new PipedWriter();
    var out = new PrintWriter(to);
    out.println("sol");
    System.out.println(out.checkError());
  }
}
