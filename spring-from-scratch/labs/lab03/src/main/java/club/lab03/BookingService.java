package club.lab03;

/** Books a court. The class is here, but no method of ClubConfig declares it. */
public class BookingService {

    public String book(String member, String court) {
        return court + " for " + member;
    }
}
