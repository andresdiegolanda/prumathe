import java.io.*;
public class Load extends Item
    implements Serializable {
  int pages = 310;
  public static void main(String[] args)
      throws Exception {
    var book = new Load();
    book.shelf = 7;
    try (var out = new ObjectOutputStream(
        new FileOutputStream("book.ser"))) {
      out.writeObject(book);
    }
    Object back;
    try (var in = new ObjectInputStream(
        new FileInputStream("book.ser"))) {
      back = in.readObject();
    }
    System.out.println(back == book);
  }
}
class Item { int shelf = 1; }
