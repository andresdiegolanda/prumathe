import java.time.*;

public class NoNew {
  public static void main(String[] args) {
    var due = new LocalDate();
    System.out.println(due);
  }
}
