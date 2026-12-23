import java.io.*;
public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Torn extends IOException { }
class Item {
  void open() throws IOException { }
}
class Book extends Item {
  void open() throws Exception { }
}
