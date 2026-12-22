public class Member {
  public static void main(String[] args) {
    Card ana = new Card("  Ana ", 7);
    System.out.println(ana);
    System.out.println(ana.name().length() + " " + ana.number());
    System.out.println(new Card("Luis"));
    System.out.println(new Card("Eva", 0));
  }
}

record Card(String name, int number) {
  Card {
    if (number < 1) throw new IllegalArgumentException("number " + number);
    name = name.strip();
  }

  Card(String name) {
    this(name, 1);
  }
}
