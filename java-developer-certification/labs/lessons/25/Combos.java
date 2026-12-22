public class Combos {
  public static void main(String[] args) {
    System.out.println("never");
  }
}

abstract class Item {
  abstract final int days();

  private abstract int pages();

  abstract static int rooms();

  abstract int copies() { return 1; }
}

class Shelf {
  abstract int size();
}

abstract final class Desk {}
