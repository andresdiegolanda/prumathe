package app;

public class Main {
  public static void main(String[] args) {
    var jobs = java.util.ServiceLoader
        .load(api.Job.class);
    System.out.println(
        jobs.stream().count());
  }
}
