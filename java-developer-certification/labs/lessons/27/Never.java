public class Never {
  public static void main(String[] args) {
    Book book = new Book();
    Integer days = 14;
    System.out.println(book instanceof Lendable);
    System.out.println(days instanceof Lendable);
    System.out.println(book instanceof Map);
    System.out.println((Map) book);
  }
}

interface Lendable {}

class Book {}

class Map {}
