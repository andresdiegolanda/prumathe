public class Main {
  public static void main(String[] args) {
    Member a = new Member();
    Member b = new Member();
    System.out.println(a == b);
    System.out.println(a.equals(b));
    System.out.println(a.id == b.id);
    System.out.println(a.id.equals(b.id));
  }
}

class Member {
  String id = new String("Ana");
}
