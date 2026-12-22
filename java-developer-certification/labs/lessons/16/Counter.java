public class Counter {
  public static void main(String[] args) {
    Member ana = new Member("Ana");
    Member luis = new Member("Luis");
    ana.loans++;
    ana.total++;
    luis.total++;
    System.out.println(ana.loans + " " + luis.loans);
    System.out.println(ana.total + " " + luis.total + " " + Member.total);
  }
}

class Member {
  static int total;
  int loans;
  String name;

  Member(String name) {
    this.name = name;
  }
}
