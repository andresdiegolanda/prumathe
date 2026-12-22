public class LabelNever {
  public static void main(String[] args) {
    Item item = new Book();
    String text = (String) item;
    System.out.println(text);
  }
}

class Item { }
class Book extends Item {
  int pages = 310;
}
class Map extends Item { }
