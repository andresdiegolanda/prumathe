public class Missing {
  public static void main(String[] args) {
    Type type = Type.BOOK;
    int days = switch (type) {
      case BOOK -> 21;
      case DVD -> 7;
    };
    System.out.println(days);
  }
}

enum Type { BOOK, DVD, MAP }
