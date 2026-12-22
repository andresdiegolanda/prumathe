import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class RoundTrip {
  static class Book implements Serializable {
    String title = "Dune";
  }

  static class Loan implements Serializable {
    Book book = new Book();
    int days = 14;
  }

  public static void main(String[] args) throws IOException, ClassNotFoundException {
    Loan loan = new Loan();
    Loan back = (Loan) copy(loan);
    System.out.println(back.book.title + " " + back.days);
    System.out.println("the same loan: " + (back == loan));
    System.out.println("the same book: " + (back.book == loan.book));
  }

  static Object copy(Object o) throws IOException, ClassNotFoundException {
    var bytes = new ByteArrayOutputStream();
    try (var out = new ObjectOutputStream(bytes)) {
      out.writeObject(o);
    }
    try (var in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {
      return in.readObject();
    }
  }
}
