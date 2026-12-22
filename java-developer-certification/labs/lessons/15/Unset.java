public class Unset {
  public static void main(String[] args) {
    System.out.println(new Card("Ana").number);
  }
}

class Card {
  final int number;
  final String name;

  Card(int n) {
    this("nobody");
  }

  Card(String s) {
    name = s;
  }
}
