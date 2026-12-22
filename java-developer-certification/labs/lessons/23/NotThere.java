public class NotThere {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.pages());
    Object same = item;
    System.out.println(same.days());
    var other = new Book();
    System.out.println(other.pages());
  }
}

class Item {
  int days() {
    return 21;
  }
}

class Book extends Item {
  int pages() {
    return 310;
  }
}
