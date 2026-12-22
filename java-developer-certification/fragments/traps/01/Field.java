public class Field {
  public static void main(String[] args) {
    Member member = new Member();
    System.out.println(member.loans);
    System.out.println(member.name);
  }
}

class Member {
  int loans;
  String name;
}
