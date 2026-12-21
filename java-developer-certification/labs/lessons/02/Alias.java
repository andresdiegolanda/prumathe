public class Alias {
  public static void main(String[] args) {
    Member first = new Member();
    first.name = "Ana";
    Member second = first;
    second.name = "Luz";
    System.out.println(first.name);
  }
}

class Member {
  String name;
}
