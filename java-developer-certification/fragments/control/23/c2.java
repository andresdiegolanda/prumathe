public class Main {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.days());
  }
}

class Item {
  int days() {
    return 21;
  }
}

class Book extends Item {
  int days() throws Exception {
    return 7;
  }
}
