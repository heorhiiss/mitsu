import { gql } from "graphql-request";

export const anilistGQL = gql`
  query ($id: Int) {
    Media(id: $id) {
      id
      idMal
      title {
        romaji
        english
        native
        userPreferred
      }
      type
      format
      status
      description(asHtml: false)
      startDate {
        year
        month
        day
      }
      endDate {
        year
        month
        day
      }
      season
      seasonYear
      episodes
      duration
      countryOfOrigin
      trailer {
        id
        site
        thumbnail
      }
      coverImage {
        extraLarge
        large
        medium
        color
      }
      bannerImage
      genres
      averageScore
      popularity
      isAdult
      rankings {
        id
        rank
        type
        format
        year
        season
        allTime
        context
      }
      siteUrl
      streamingEpisodes {
        title
        thumbnail
        url
        site
      }
    }
  }
`;
