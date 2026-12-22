public class Meant {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.extend(7));
  }
}

class Item {
  int extend(long days) {
    return 1;
  }
}

class Book extends Item {
  @Override
  int extend(int days) {
    return 2;
  }
}
