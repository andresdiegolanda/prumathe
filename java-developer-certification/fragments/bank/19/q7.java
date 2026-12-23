public class Main {
  public static void main(String[] args) {
    var name = new StringBuilder("Emma");
    Card a = new Card(name);
    Card b = new Card(name);
    name.append("!");
    a.name().append("?");
    System.out.println(b.name());
  }
}
record Card(StringBuilder name) { }
