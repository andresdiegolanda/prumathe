public class Main {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.print(item.days() + " ");
    System.out.println(item.days);
  }
}

class Item {
  int days = 21;
  Item() {
    System.out.print(days() + " ");
  }
  int days() { return days; }
}

class Book extends Item {
  int days = 7;
  int days() { return days; }
}
