public class Main {
  public static void main(String[] args) {
    Item[] all = {new Item(), new Book()};
    int sum = all[0].n + all[1].n;
    sum += ((Book) all[1]).n;
    System.out.println(sum);
  }
}
class Item {
  int n = 1;
}
class Book extends Item {
  int n = 10;
}
