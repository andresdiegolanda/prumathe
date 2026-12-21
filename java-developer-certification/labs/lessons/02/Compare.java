public class Compare {
  public static void main(String[] args) {
    Member a = new Member();
    Member b = new Member();
    Member c = a;
    System.out.println(a == b);
    System.out.println(a == c);
    System.out.println(a.equals(b));
  }
}

class Member {
  String name;
}
