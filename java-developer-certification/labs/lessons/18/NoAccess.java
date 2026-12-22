import java.util.ArrayList;

public class NoAccess extends ArrayList<String> {
  public static void main(String[] args) {
    ArrayList<String> list = new NoAccess();
    System.out.println(list.modCount);
    System.out.println(new Card().pin);
  }
}

class Card {
  private int pin = 1234;
}
