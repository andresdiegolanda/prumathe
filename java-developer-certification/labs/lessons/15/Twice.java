public class Twice {
  public static void main(String[] args) {
    System.out.println(new Card(7).number);
  }
}

class Card {
  final int number = 1;

  Card(int n) {
    number = n;
  }
}
