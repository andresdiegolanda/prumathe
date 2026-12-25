package club.lab08;

import org.springframework.beans.factory.annotation.Value;

/** Three names that Spring brings ready: systemProperties, systemEnvironment and environment. */
public class Season {

    /** Only the system properties of Java. */
    @Value("#{systemProperties['club.season']}")
    String season;

    /** This key is in club.properties, not in the system properties. */
    @Value("#{systemProperties['club.courts']}")
    String courtsInSystem;

    /** The Environment looks in all its sources, and the file is one of them. */
    @Value("#{environment['club.courts']}")
    String courtsInEnvironment;

    /** Only the environment variables. After ?: goes what is used when there is nothing. */
    @Value("#{systemEnvironment['CLUB_CITY'] ?: 'no city'}")
    String city;
}
